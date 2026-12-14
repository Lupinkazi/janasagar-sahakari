"use client";

import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import type { Testimonial } from "@/lib/server/content";
import { deleteTestimonial, moveTestimonial, saveTestimonial } from "../actions";
import { prepareTestimonialImage } from "../image-tools";
import { TESTIMONIAL_LIMITS as L, toNepaliDigits } from "../limits";
import { AdminDialog, ConfirmDialog, ImagePicker, StatusToast, useStatus } from "../ui";

const FAILED = "परिवर्तन सुरक्षित गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।";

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
          नाम<b aria-hidden="true"> *</b>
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
        <label htmlFor="testimonial-role">पद / परिचय</label>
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
          जस्तै: अध्यक्ष, सञ्चालक समिति (ऐच्छिक)। नामपछि देखिन्छ।
        </p>
      </div>
      <div className="admin-field">
        <label htmlFor="testimonial-quote">
          अभिव्यक्ति<b aria-hidden="true"> *</b>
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
          बढीमा {toNepaliDigits(L.quoteMax)} अक्षर। दुई–तीन वाक्य राम्रो देखिन्छ।
        </p>
      </div>
      <ImagePicker
        currentSrc={testimonial?.image}
        hint={
          testimonial
            ? "नयाँ फोटो छानेमा पुरानो फोटो बदलिन्छ। फोटो वर्गाकारमा काटिन्छ।"
            : "अनुहार देखिने फोटो छान्नुहोस्। फोटो स्वतः वर्गाकारमा काटिन्छ।"
        }
        id="testimonial-image"
        label="फोटो"
        onChange={setImage}
        required={!testimonial}
      />
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          रद्द गर्नुहोस्
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "सुरक्षित गर्दै…" : testimonial ? "परिवर्तन सुरक्षित गर्नुहोस्" : "अभिव्यक्ति थप्नुहोस्"}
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
          <p className="eyebrow">सामग्री</p>
          <h1>अभिव्यक्ति</h1>
          <p>यहाँका अभिव्यक्तिहरू वेबसाइटको अभिव्यक्ति पृष्ठमा यही क्रममा देखिन्छन्।</p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href="/suggestions" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> अभिव्यक्ति पृष्ठ
          </a>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> नयाँ अभिव्यक्ति
          </button>
        </div>
      </header>

      {testimonials.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>अहिले कुनै अभिव्यक्ति छैन।</p>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> पहिलो अभिव्यक्ति थप्नुहोस्
          </button>
        </div>
      ) : (
        <ol className="notice-list" aria-busy={pending}>
          {testimonials.map((t, i) => (
            <li className="admin-card notice-row testimonial-row" key={t.id}>
              <span className="notice-row__order" aria-hidden="true">
                {toNepaliDigits(i + 1)}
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
                    aria-label={`${t.name} माथि सार्नुहोस्`}
                    className="icon-btn"
                    disabled={pending || (page === 1 && i === 0)}
                    onClick={() => run(() => moveTestimonial(t.id, "up"))}
                    type="button"
                  >
                    <ArrowUp aria-hidden size={18} />
                  </button>
                  <button
                    aria-label={`${t.name} तल सार्नुहोस्`}
                    className="icon-btn"
                    disabled={pending || (page === pages && i === testimonials.length - 1)}
                    onClick={() => run(() => moveTestimonial(t.id, "down"))}
                    type="button"
                  >
                    <ArrowDown aria-hidden size={18} />
                  </button>
                </div>
                <button className="btn btn--tint btn--sm" onClick={() => setEditing(t)} type="button">
                  <Pencil aria-hidden size={16} /> सम्पादन
                </button>
                <button className="btn btn--danger-soft btn--sm" onClick={() => setDeleting(t)} type="button">
                  <Trash2 aria-hidden size={16} /> हटाउनुहोस्
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <AdminDialog
        onClose={() => setEditing(null)}
        open={editing !== null}
        title={editing === "new" ? "नयाँ अभिव्यक्ति" : "अभिव्यक्ति सम्पादन"}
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
        confirmLabel="हटाउनुहोस्"
        message={deleting ? `${deleting.name}को अभिव्यक्ति वेबसाइटबाट हटाइनेछ। यो फिर्ता गर्न सकिँदैन।` : ""}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && run(() => deleteTestimonial(deleting.id), () => setDeleting(null))}
        open={deleting !== null}
        pending={pending}
        title="अभिव्यक्ति हटाउने?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
