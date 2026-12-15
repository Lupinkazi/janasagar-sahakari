"use client";

import { CircleCheck, CircleDashed, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import type { Ad, AdMediaType } from "@/lib/server/content";
import { deleteAd, saveAd, setAdActive } from "../actions";
import { prepareAdMedia } from "../image-tools";
import { AD_LIMITS as L, AD_MEDIA_MAX_MB } from "../limits";
import { AdminDialog, ConfirmDialog, StatusToast, useStatus } from "../ui";

const FAILED = "Could not save changes. Please try again.";
const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm";

/** File picker with a preview that works for both images and videos. */
function AdMediaPicker({
  id,
  label,
  hint,
  required,
  currentSrc,
  currentKind,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  required?: boolean;
  currentSrc?: string;
  currentKind?: AdMediaType;
  onChange: (file: File | null) => void;
}) {
  const [preview, setPreview] = useState<{ src: string; kind: AdMediaType } | null>(null);
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview.src);
  }, [preview]);

  const shown = preview ?? (currentSrc && currentKind ? { src: currentSrc, kind: currentKind } : null);
  return (
    <div className="admin-field">
      <label htmlFor={id}>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
      </label>
      <div className="ad-picker">
        <div className="ad-picker__preview">
          {shown ? (
            shown.kind === "video" ? (
              <video controls muted playsInline preload="metadata" src={shown.src} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" src={shown.src} />
            )
          ) : (
            <span>No file selected</span>
          )}
        </div>
        <div className="image-picker__control">
          <input
            accept={ACCEPT}
            aria-describedby={`${id}-hint`}
            id={id}
            onChange={(e) => {
              const file = e.currentTarget.files?.[0] ?? null;
              setPreview(file ? { src: URL.createObjectURL(file), kind: file.type.startsWith("video/") ? "video" : "image" } : null);
              onChange(file);
            }}
            required={required}
            type="file"
          />
          <p className="admin-hint" id={`${id}-hint`}>
            {hint}
          </p>
        </div>
      </div>
    </div>
  );
}

function AdForm({
  ad,
  defaultSlot,
  anyActive,
  onDone,
  onCancel,
}: {
  ad: Ad | null;
  defaultSlot: Ad['slot'];
  anyActive: boolean;
  onDone: (message: string) => void;
  onCancel: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [active, setActive] = useState(ad ? ad.active : !anyActive);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError(null);
    if (file && file.size > AD_MEDIA_MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size: ${String(AD_MEDIA_MAX_MB)} MB.`);
      return;
    }
    startTransition(async () => {
      try {
        data.delete("media");
        if (file) data.set("media", await prepareAdMedia(file));
        const result = await saveAd(data);
        if (result.ok) onDone(result.message);
        else setError(result.error);
      } catch {
        setError(FAILED);
      }
    });
  }

  return (
    <form className="admin-form" method="post" onSubmit={onSubmit}>
      {ad ? <input name="id" type="hidden" value={ad.id} /> : null}
      <div className="admin-field">
        <label htmlFor="ad-title">
          Name<b aria-hidden="true"> *</b>
        </label>
        <input
          autoComplete="off"
          data-autofocus
          defaultValue={ad?.title}
          id="ad-title"
          maxLength={L.titleMax}
          name="title"
          required
          type="text"
        />
        <p className="admin-hint">For internal use only. Not shown on the website.</p>
      </div>
      <div className="admin-field">
        <label htmlFor="ad-slot">Ad placement</label>
        <select id="ad-slot" name="slot" defaultValue={ad?.slot ?? defaultSlot}>
          <option value="1">1 · Below the main heading</option>
          <option value="2">2 · Above the cooperative principles</option>
        </select>
      </div>
      <AdMediaPicker
        currentKind={ad?.mediaType}
        currentSrc={ad?.media}
        hint={`Image (JPG, PNG, WebP, GIF, AVIF) or video (MP4, WebM), up to ${String(AD_MEDIA_MAX_MB)} MB. ${
          ad ? "Choose a new file to replace the current one (optional)." : "Large images are resized automatically."
        }`}
        id="ad-media"
        label="Ad file"
        onChange={setFile}
        required={!ad}
      />
      <div className="admin-field">
        <label htmlFor="ad-alt">Alt text</label>
        <input
          autoComplete="off"
          defaultValue={ad?.alt}
          id="ad-alt"
          maxLength={L.altMax}
          name="alt"
          type="text"
        />
        <p className="admin-hint">Briefly describe the ad for screen readers. If blank, the ad name will be used.</p>
      </div>
      <div className="admin-field">
        <label htmlFor="ad-href">Link</label>
        <input
          aria-describedby="ad-href-hint"
          autoComplete="off"
          defaultValue={ad?.href}
          id="ad-href"
          maxLength={L.hrefMax}
          name="href"
          placeholder="https://example.com or /contact"
          type="text"
        />
        <p className="admin-hint" id="ad-href-hint">
          Optional. Clicking the ad opens this address. External links must start with https://.
        </p>
      </div>
      <div className="admin-field">
        <label className="choice">
          <input checked={active} name="active" onChange={(e) => setActive(e.currentTarget.checked)} type="checkbox" value="1" />
          <span>Show on homepage</span>
        </label>
        <p className="admin-hint">Activating this ad replaces only the active ad in the same placement.</p>
      </div>
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "Saving…" : ad ? "Save changes" : "Add ad"}
        </button>
      </div>
    </form>
  );
}

export function AdsManager({ ads, activeSlots }: { ads: Ad[]; activeSlots: Ad["slot"][] }) {
  const [editing, setEditing] = useState<Ad | "new" | null>(null);
  const [deleting, setDeleting] = useState<Ad | null>(null);
  const [status, setStatus] = useStatus();
  const [pending, startTransition] = useTransition();
  const defaultSlot = activeSlots.includes(1) ? 2 : 1;
  const anyActive = activeSlots.includes(defaultSlot);

  const run = (action: () => Promise<{ ok: boolean; message?: string; error?: string }>, after?: () => void) =>
    startTransition(async () => {
      try {
        const r = await action();
        if (r.ok && r.message) setStatus({ ok: true, text: r.message });
        if (!r.ok) setStatus({ ok: false, text: r.error ?? FAILED });
      } catch {
        setStatus({ ok: false, text: FAILED });
      }
      after?.();
    });

  return (
    <>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">Content</p>
          <h1>Ads</h1>
          <p>
            Choose a separate image or video for each of the two homepage placements.
          </p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href="/" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> Homepage
          </a>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> New ad
          </button>
        </div>
      </header>

      {ads.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>No ads yet. Active ads appear in the homepage hero.</p>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> Add first ad
          </button>
        </div>
      ) : (
        <ul className="ad-list" aria-busy={pending}>
          {ads.map((ad) => (
            <li className="admin-card ad-row" key={ad.id}>
              <div className="ad-row__preview">
                {ad.mediaType === "video" ? (
                  <video controls muted playsInline preload="metadata" src={ad.media} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" loading="lazy" src={ad.media} />
                )}
              </div>
              <div className="notice-row__text ad-row__text">
                <h2>{ad.title}</h2>
                <p>{ad.alt || ad.href || "No description"}</p>
                <div className="ad-row__meta">
                  <span className="admin-badge">{ad.slot === 2 ? "2 · Above principles" : "1 · Below heading"}</span>
                  <span className={`ad-status ${ad.active ? "ad-status--on" : "ad-status--off"}`}>
                    {ad.active ? <CircleCheck aria-hidden size={15} /> : <CircleDashed aria-hidden size={15} />}
                    {ad.active ? "Active" : "Inactive"}
                  </span>
                  <span className="admin-badge">{ad.mediaType === "video" ? "Video" : "Image"}</span>
                  {ad.href ? <span className="admin-badge">Link</span> : null}
                </div>
              </div>
              <div className="ad-row__actions">
                <button
                  aria-pressed={ad.active}
                  className={`btn btn--sm ${ad.active ? "btn--outline" : "btn--tint"}`}
                  disabled={pending}
                  onClick={() => run(() => setAdActive(ad.id, !ad.active))}
                  type="button"
                >
                  {ad.active ? "Deactivate" : "Activate"}
                </button>
                <button className="btn btn--tint btn--sm" onClick={() => setEditing(ad)} type="button">
                  <Pencil aria-hidden size={16} /> Edit
                </button>
                <button className="btn btn--danger-soft btn--sm" onClick={() => setDeleting(ad)} type="button">
                  <Trash2 aria-hidden size={16} /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AdminDialog
        description="Upload an image or video and optionally add a link."
        onClose={() => setEditing(null)}
        open={editing !== null}
        title={editing === "new" ? "New ad" : "Edit ad"}
        wide
      >
        <AdForm
          ad={editing === "new" ? null : editing}
          defaultSlot={defaultSlot}
          anyActive={anyActive}
          onCancel={() => setEditing(null)}
          onDone={(message) => {
            setEditing(null);
            setStatus({ ok: true, text: message });
          }}
        />
      </AdminDialog>

      <ConfirmDialog
        confirmLabel="Delete"
        message={deleting ? `The ad “${deleting.title}” and its file will be permanently deleted.` : ""}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && run(() => deleteAd(deleting.id), () => setDeleting(null))}
        open={deleting !== null}
        pending={pending}
        title="Delete ad?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
