"use client";

import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import type { Testimonial } from "@/lib/server/content";
import { deleteTestimonial, moveTestimonial, saveTestimonial } from "../actions";
import { prepareTestimonialImage } from "../image-tools";
import { TESTIMONIAL_LIMITS as L } from "../limits";
import { AdminDialog, ConfirmDialog, ImagePicker, StatusToast, useStatus } from "../ui";

const FAILED = "Could not save changes. Please try again.";

function TestimonialForm({
  testimonial,
  onDone,
  onCancel,
}: {
  testimonial: Testimonial | null;
  onDone: (message: string) => void;
  onCancel: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError(null);
    startTransition(async () => {
      try {
        data.delete("image");
        if (image) data.set("image", await prepareTestimonialImage(image));
        const result = await saveTestimonial(data);
        if (result.ok) onDone(result.message);
        else setError(result.error);
      } catch {
        setError(FAILED);
      }
    });
  }

  return (
    <form className="admin-form" method="post" onSubmit={onSubmit}>
      {testimonial ? <input name="id" type="hidden" value={testimonial.id} /> : null}
      <div className="admin-field">
        <label htmlFor="testimonial-name">
          Name<b aria-hidden="true"> *</b>
        </label>
        <input
          autoComplete="off"
          data-autofocus
          defaultValue={testimonial?.name}
          id="testimonial-name"
          maxLength={L.nameMax}
          name="name"
          required
          type="text"
        />
      </div>
      <div className="admin-field">
        <label htmlFor="testimonial-role">Role or introduction</label>
        <input
          aria-describedby="testimonial-role-hint"
          autoComplete="off"
          defaultValue={testimonial?.role}
          id="testimonial-role"
          maxLength={L.roleMax}
          name="role"
          type="text"
        />
        <p className="admin-hint" id="testimonial-role-hint">
          For example, Board Chair (optional). Appears after the name.
        </p>
      </div>
      <div className="admin-field">
        <label htmlFor="testimonial-quote">
          Testimonial<b aria-hidden="true"> *</b>
        </label>
        <textarea
          aria-describedby="testimonial-quote-hint"
          defaultValue={testimonial?.quote}
          id="testimonial-quote"
          maxLength={L.quoteMax}
          name="quote"
          required
          rows={5}
        />
        <p className="admin-hint" id="testimonial-quote-hint">
          Up to {String(L.quoteMax)} characters. Two or three sentences work best.
        </p>
      </div>
      <ImagePicker
        currentSrc={testimonial?.image}
        hint={
          testimonial
            ? "Choose a new photo to replace the current one. It will be cropped to a square."
            : "Choose a clear portrait. It will be cropped to a square."
        }
        id="testimonial-image"
        label="Photo"
        onChange={setImage}
        required={!testimonial}
      />
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "Saving…" : testimonial ? "Save changes" : "Add testimonial"}
        </button>
      </div>
    </form>
  );
}

export function TestimonialsManager({ testimonials, page, pages }: { page: number; pages: number; testimonials: Testimonial[] }) {
  const [editing, setEditing] = useState<Testimonial | "new" | null>(null);
  const [deleting, setDeleting] = useState<Testimonial | null>(null);
  const [status, setStatus] = useStatus();
  const [pending, startTransition] = useTransition();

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
          <h1>Testimonials</h1>
          <p>Testimonials appear in this order on the testimonials page.</p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href="/suggestions" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> View testimonials
          </a>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> New testimonial
          </button>
        </div>
      </header>

      {testimonials.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>No testimonials yet.</p>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> Add first testimonial
          </button>
        </div>
      ) : (
        <ol className="notice-list" aria-busy={pending}>
          {testimonials.map((t, i) => (
            <li className="admin-card notice-row testimonial-row" key={t.id}>
              <span className="notice-row__order" aria-hidden="true">
                {String(i + 1)}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="testimonial-row__image" loading="lazy" src={t.image} />
              <div className="notice-row__text">
                <h2>{t.name}</h2>
                {t.role ? <span className="admin-badge">{t.role}</span> : null}
                <p>{t.quote}</p>
              </div>
              <div className="notice-row__actions">
                <div className="notice-row__order-buttons">
                  <button
                    aria-label={`${t.name} Move up`}
                    className="icon-btn"
                    disabled={pending || (page === 1 && i === 0)}
                    onClick={() => run(() => moveTestimonial(t.id, "up"))}
                    type="button"
                  >
                    <ArrowUp aria-hidden size={18} />
                  </button>
                  <button
                    aria-label={`${t.name} Move down`}
                    className="icon-btn"
                    disabled={pending || (page === pages && i === testimonials.length - 1)}
                    onClick={() => run(() => moveTestimonial(t.id, "down"))}
                    type="button"
                  >
                    <ArrowDown aria-hidden size={18} />
                  </button>
                </div>
                <button className="btn btn--tint btn--sm" onClick={() => setEditing(t)} type="button">
                  <Pencil aria-hidden size={16} /> Edit
                </button>
                <button className="btn btn--danger-soft btn--sm" onClick={() => setDeleting(t)} type="button">
                  <Trash2 aria-hidden size={16} /> Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <AdminDialog
        onClose={() => setEditing(null)}
        open={editing !== null}
        title={editing === "new" ? "New testimonial" : "Edit testimonial"}
        wide
      >
        <TestimonialForm
          onCancel={() => setEditing(null)}
          onDone={(message) => {
            setEditing(null);
            setStatus({ ok: true, text: message });
          }}
          testimonial={editing === "new" ? null : editing}
        />
      </AdminDialog>

      <ConfirmDialog
        confirmLabel="Delete"
        message={deleting ? `${deleting.name}’s testimonial will be permanently removed from the website.` : ""}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && run(() => deleteTestimonial(deleting.id), () => setDeleting(null))}
        open={deleting !== null}
        pending={pending}
        title="Delete testimonial?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
