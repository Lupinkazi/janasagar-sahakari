"use client";

import { CircleCheck, CircleDashed, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import type { Ad, AdMediaType } from "@/lib/server/content";
import { deleteAd, saveAd, setAdActive } from "../actions";
import { prepareAdMedia } from "../image-tools";
import { AD_LIMITS as L, AD_MEDIA_MAX_MB, toNepaliDigits } from "../limits";
import { AdminDialog, ConfirmDialog, StatusToast, useStatus } from "../ui";

const FAILED = "परिवर्तन सुरक्षित गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।";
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
            <span>कुनै फाइल छानिएको छैन</span>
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
      setError(`फाइल धेरै ठूलो छ। बढीमा ${toNepaliDigits(AD_MEDIA_MAX_MB)} MB को फाइल छान्नुहोस्।`);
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
          नाम<b aria-hidden="true"> *</b>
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
        <p className="admin-hint">प्यानलमा चिन्नका लागि मात्र; वेबसाइटमा देखिँदैन।</p>
      </div>
      <div className="admin-field">
        <label htmlFor="ad-slot">विज्ञापन स्थान</label>
        <select id="ad-slot" name="slot" defaultValue={ad?.slot ?? defaultSlot}>
          <option value="1">१ · मुख्य शीर्षकमुनि</option>
          <option value="2">२ · सहकारीका सिद्धान्तहरू माथि</option>
        </select>
      </div>
      <AdMediaPicker
        currentKind={ad?.mediaType}
        currentSrc={ad?.media}
        hint={`चित्र (JPG, PNG, WebP, GIF, AVIF) वा भिडियो (MP4, WebM), बढीमा ${toNepaliDigits(AD_MEDIA_MAX_MB)} MB। ${
          ad ? "नयाँ फाइल छानेमा पुरानो फाइल बदलिन्छ (ऐच्छिक)।" : "ठूला चित्रहरू स्वतः सानो बनाइन्छन्।"
        }`}
        id="ad-media"
        label="विज्ञापन फाइल"
        onChange={setFile}
        required={!ad}
      />
      <div className="admin-field">
        <label htmlFor="ad-alt">वैकल्पिक पाठ</label>
        <input
          autoComplete="off"
          defaultValue={ad?.alt}
          id="ad-alt"
          maxLength={L.altMax}
          name="alt"
          type="text"
        />
        <p className="admin-hint">विज्ञापनमा के छ भन्ने छोटो वर्णन। स्क्रिन रिडरले पढ्छ। खाली राखेमा नाम प्रयोग हुन्छ।</p>
      </div>
      <div className="admin-field">
        <label htmlFor="ad-href">लिङ्क</label>
        <input
          aria-describedby="ad-href-hint"
          autoComplete="off"
          defaultValue={ad?.href}
          id="ad-href"
          maxLength={L.hrefMax}
          name="href"
          placeholder="https://example.com वा /contact"
          type="text"
        />
        <p className="admin-hint" id="ad-href-hint">
          ऐच्छिक। विज्ञापनमा क्लिक गर्दा यो ठेगाना खुल्छ। बाह्य लिङ्क https:// बाट सुरु हुनुपर्छ।
        </p>
      </div>
      <div className="admin-field">
        <label className="choice">
          <input checked={active} name="active" onChange={(e) => setActive(e.currentTarget.checked)} type="checkbox" value="1" />
          <span>गृहपृष्ठमा सक्रिय राख्नुहोस्</span>
        </label>
        <p className="admin-hint">नयाँ विज्ञापन सक्रिय गर्दा त्यही स्थानको अघिल्लो विज्ञापन मात्र निष्क्रिय हुन्छ।</p>
      </div>
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          रद्द गर्नुहोस्
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "सुरक्षित गर्दै…" : ad ? "परिवर्तन सुरक्षित गर्नुहोस्" : "विज्ञापन थप्नुहोस्"}
        </button>
      </div>
    </form>
  );
}

export function AdsManager({ ads }: { ads: Ad[] }) {
  const [editing, setEditing] = useState<Ad | "new" | null>(null);
  const [deleting, setDeleting] = useState<Ad | null>(null);
  const [status, setStatus] = useStatus();
  const [pending, startTransition] = useTransition();
  const defaultSlot = ads.some((ad) => ad.slot === 1 && ad.active) ? 2 : 1;
  const anyActive = ads.some((ad) => ad.slot === defaultSlot && ad.active);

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
          <p className="eyebrow">सामग्री</p>
          <h1>विज्ञापन</h1>
          <p>
            गृहपृष्ठका दुई स्थानमा छुट्टाछुट्टै चित्र वा भिडियो राख्न सकिन्छ।
          </p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href="/" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> गृहपृष्ठ
          </a>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> नयाँ विज्ञापन
          </button>
        </div>
      </header>

      {ads.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>अहिले कुनै विज्ञापन छैन। थपिएको विज्ञापन गृहपृष्ठको हिरोमा देखिन्छ।</p>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> पहिलो विज्ञापन थप्नुहोस्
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
                <p>{ad.alt || ad.href || "थप विवरण छैन"}</p>
                <div className="ad-row__meta">
                  <span className="admin-badge">{ad.slot === 2 ? "२ · सिद्धान्तहरू माथि" : "१ · शीर्षकमुनि"}</span>
                  <span className={`ad-status ${ad.active ? "ad-status--on" : "ad-status--off"}`}>
                    {ad.active ? <CircleCheck aria-hidden size={15} /> : <CircleDashed aria-hidden size={15} />}
                    {ad.active ? "सक्रिय" : "निष्क्रिय"}
                  </span>
                  <span className="admin-badge">{ad.mediaType === "video" ? "भिडियो" : "चित्र"}</span>
                  {ad.href ? <span className="admin-badge">लिङ्क</span> : null}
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
                  {ad.active ? "निष्क्रिय गर्नुहोस्" : "सक्रिय गर्नुहोस्"}
                </button>
                <button className="btn btn--tint btn--sm" onClick={() => setEditing(ad)} type="button">
                  <Pencil aria-hidden size={16} /> सम्पादन
                </button>
                <button className="btn btn--danger-soft btn--sm" onClick={() => setDeleting(ad)} type="button">
                  <Trash2 aria-hidden size={16} /> हटाउनुहोस्
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AdminDialog
        description="चित्र वा भिडियो राख्नुहोस्; ऐच्छिक रूपमा क्लिक लिङ्क पनि।"
        onClose={() => setEditing(null)}
        open={editing !== null}
        title={editing === "new" ? "नयाँ विज्ञापन" : "विज्ञापन सम्पादन"}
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
        confirmLabel="हटाउनुहोस्"
        message={deleting ? `"${deleting.title}" विज्ञापन र यसको फाइल हटाइनेछ। यो फिर्ता गर्न सकिँदैन।` : ""}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && run(() => deleteAd(deleting.id), () => setDeleting(null))}
        open={deleting !== null}
        pending={pending}
        title="विज्ञापन हटाउने?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
