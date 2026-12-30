"use client";

import { useRouter } from "next/navigation";

import { ExternalLink, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import { GALLERY_CATEGORIES, type GallerySlug } from "@/lib/content/gallery-categories";
import type { GalleryPhotoRecord } from "@/lib/server/content";
import { addGalleryPhoto, deleteGalleryPhoto, updateGalleryPhoto } from "../actions";
import { prepareGalleryImage } from "../image-tools";
import { AdminDialog, ConfirmDialog, ImagePicker, StatusToast, useStatus } from "../ui";

function notifyGallery() {
  if (!("BroadcastChannel" in window)) return;
  const channel = new BroadcastChannel("gallery");
  channel.postMessage("changed");
  channel.close();
}

const FAILED = "Could not save changes. Please try again.";
const ALL = "all";
const labelOf = (slug: string) => GALLERY_CATEGORIES.find((c) => c.slug === slug)?.adminLabel ?? slug;

async function withVariants(data: FormData, file: File) {
  const v = await prepareGalleryImage(file);
  data.set("full", v.full);
  data.set("card", v.card);
  data.set("thumb", v.thumb);
  data.set("width", String(v.width));
  data.set("height", String(v.height));
  return data;
}

function CategoryRadios({ name, defaultValue }: { name: string; defaultValue: GallerySlug }) {
  return (
    <fieldset className="admin-fieldset">
      <legend>Category</legend>
      <div className="choice-group">
        {GALLERY_CATEGORIES.map((c) => (
          <label className="choice" key={c.slug}>
            <input defaultChecked={c.slug === defaultValue} name={name} required type="radio" value={c.slug} />
            <span>{c.adminLabel}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Adds one or more photos; each is resized in the browser and uploaded in turn. */
function UploadForm({
  category,
  onDone,
  onCancel,
}: {
  category: GallerySlug;
  onDone: (message: string, ok: boolean, target: string) => void;
  onCancel: () => void;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = new FormData(event.currentTarget).get("category");
    if (typeof target !== "string" || !files.length) return;
    setError(null);
    setProgress(0);
    let added = 0;
    let lastError: string | null = null;
    for (const file of files) {
      try {
        const data = new FormData();
        data.set("category", target);
        const result = await addGalleryPhoto(await withVariants(data, file));
        if (result.ok) added++;
        else lastError = result.error;
      } catch {
        lastError = FAILED;
      }
      setProgress((p) => (p ?? 0) + 1);
    }
    if (lastError && added === 0) {
      setProgress(null);
      setError(lastError);
      return;
    }
    const msg = `${added} ${added === 1 ? "photo" : "photos"} added to ${labelOf(target)}.`;
    onDone(lastError ? `${msg} Some photos could not be added.` : msg, !lastError, target);
  }

  const busy = progress !== null;
  return (
    <form className="admin-form" method="post" onSubmit={onSubmit}>
      <CategoryRadios defaultValue={category} name="category" />
      <div className="admin-field">
        <label htmlFor="gallery-files">
          Photos<b aria-hidden="true"> *</b>
        </label>
        <input
          accept="image/jpeg,image/png,image/webp"
          aria-describedby="gallery-files-hint"
          id="gallery-files"
          multiple
          onChange={(e) => setFiles(Array.from(e.currentTarget.files ?? []))}
          required
          type="file"
        />
        <p className="admin-hint" id="gallery-files-hint">
          Select one or more photos. They are resized automatically before upload.
        </p>
      </div>
      {files.length ? (
        <ul className="upload-previews" aria-label="Selected photos">
          {files.map((f) => (
            <li key={`${f.name}-${f.size}-${f.lastModified}`}>
              <FilePreview file={f} />
            </li>
          ))}
        </ul>
      ) : null}
      {busy ? (
        <div className="admin-field">
          <label htmlFor="upload-progress">
            Uploading: {String(progress)} / {String(files.length)}
          </label>
          <progress id="upload-progress" max={files.length} value={progress} />
        </div>
      ) : null}
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" disabled={busy} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="btn btn--primary" disabled={busy} type="submit">
          <Upload aria-hidden size={18} />
          {busy ? "Uploading…" : files.length ? `Upload ${files.length} ${files.length === 1 ? "photo" : "photos"}` : "Upload"}
        </button>
      </div>
    </form>
  );
}

function FilePreview({ file }: { file: File }) {
  const [src] = useState(() => URL.createObjectURL(file));
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={file.name} onLoad={() => URL.revokeObjectURL(src)} src={src} />;
}

function EditPhotoForm({
  photo,
  onDone,
  onCancel,
}: {
  photo: GalleryPhotoRecord;
  onDone: (message: string, target: string) => void;
  onCancel: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    startTransition(async () => {
      try {
        const data = new FormData();
        data.set("id", String(photo.id));
        data.set("category", String(form.get("category")));
        const result = await updateGalleryPhoto(file ? await withVariants(data, file) : data);
        if (result.ok) onDone(result.message, String(data.get("category")));
        else setError(result.error);
      } catch {
        setError(FAILED);
      }
    });
  }

  return (
    <form className="admin-form" method="post" onSubmit={onSubmit}>
      <CategoryRadios defaultValue={photo.category} name="category" />
      <ImagePicker
        currentSrc={photo.thumb}
        hint="Choose a new photo to replace this one (optional)."
        id="replace-photo"
        label="Replace photo"
        onChange={setFile}
      />
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

export function GalleryManager({ photos, filter, counts, page }: {
  page: number;
  photos: GalleryPhotoRecord[];
  filter: GallerySlug | typeof ALL;
  counts: Record<string, number>;
}) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<GalleryPhotoRecord | null>(null);
  const [deleting, setDeleting] = useState<GalleryPhotoRecord | null>(null);
  const [status, setStatus] = useStatus();
  const [pending, startTransition] = useTransition();

  const filters = [
    { slug: ALL, label: "All", count: Object.values(counts).reduce((sum, n) => sum + n, 0) },
    ...GALLERY_CATEGORIES.map((c) => ({
      slug: c.slug,
      label: c.adminLabel,
      count: counts[c.slug] ?? 0,
    })),
  ];

  function showSaved(target: string) {
    router.replace(filter === ALL ? "/admin/gallery" : `/admin/gallery?category=${target}`);
    notifyGallery();
  }

  const confirmDelete = () => {
    if (!deleting) return;
    startTransition(async () => {
      try {
        const r = await deleteGalleryPhoto(deleting.id);
        if (r.ok) notifyGallery();
        setStatus(r.ok ? { ok: true, text: r.message } : { ok: false, text: r.error });
      } catch {
        setStatus({ ok: false, text: FAILED });
      }
      setDeleting(null);
    });
  };

  return (
    <>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">Content</p>
          <h1>Gallery</h1>
          <p>Add, replace or delete photos by category. Newest uploads and replacements appear first.</p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href={`/gallery?page=${page}${filter === ALL ? "" : `&category=${filter}`}`} rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> View gallery
          </a>
          <button className="btn btn--primary" onClick={() => setUploading(true)} type="button">
            <Plus aria-hidden size={18} /> Add photos
          </button>
        </div>
      </header>

      <div className="admin-filters" role="group" aria-label="Filter by category">
        {filters.map((f) => (
          <button
            aria-pressed={filter === f.slug}
            className="admin-filter"
            key={f.slug}
            onClick={() => router.push(f.slug === ALL ? "/admin/gallery" : `/admin/gallery?category=${f.slug}`, { scroll: false })}
            type="button"
          >
            {f.label}
            <span className="admin-filter__count">{String(f.count)}</span>
          </button>
        ))}
      </div>

      {photos.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>No photos in this category yet.</p>
          <button className="btn btn--primary" onClick={() => setUploading(true)} type="button">
            <Plus aria-hidden size={18} /> Add photos
          </button>
        </div>
      ) : (
        <ul className="photo-grid" aria-busy={pending}>
          {photos.map((p, i) => (
            <li className="photo-card" key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={`${labelOf(p.category)}: photo ${String(i + 1)}`} loading="lazy" src={p.thumb} />
              <div className="photo-card__bar">
                <span className="admin-badge">{labelOf(p.category)}</span>
                <div className="photo-card__actions">
                  <button
                    aria-label={`Edit photo ${i + 1}`}
                    className="icon-btn"
                    onClick={() => setEditing(p)}
                    type="button"
                  >
                    <Pencil aria-hidden size={17} />
                  </button>
                  <button
                    aria-label={`Delete photo ${i + 1}`}
                    className="icon-btn icon-btn--danger"
                    onClick={() => setDeleting(p)}
                    type="button"
                  >
                    <Trash2 aria-hidden size={17} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AdminDialog
        description="Selected photos will appear in their category and in the All tab."
        onClose={() => setUploading(false)}
        open={uploading}
        title="Add photos"
        wide
      >
        <UploadForm
          category={filter === ALL ? GALLERY_CATEGORIES[0].slug : filter}
          onCancel={() => setUploading(false)}
          onDone={(text, ok, target) => {
            showSaved(target);
            setUploading(false);
            setStatus({ ok, text });
          }}
        />
      </AdminDialog>

      <AdminDialog onClose={() => setEditing(null)} open={editing !== null} title="Edit photo">
        {editing ? (
          <EditPhotoForm
            onCancel={() => setEditing(null)}
            onDone={(text, target) => {
              showSaved(target);
              setEditing(null);
              setStatus({ ok: true, text });
            }}
            photo={editing}
          />
        ) : null}
      </AdminDialog>

      <ConfirmDialog
        confirmLabel="Delete"
        message="This photo will be permanently removed from the gallery."
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        open={deleting !== null}
        pending={pending}
        title="Delete photo?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
