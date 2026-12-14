"use client";

import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import type { Notice } from "@/lib/server/content";
import { deleteNotice, moveNotice, saveNotice } from "../actions";
import { prepareNoticeImage } from "../image-tools";
import { NOTICE_LIMITS as L, toNepaliDigits } from "../limits";
import { AdminDialog, ConfirmDialog, ImagePicker, StatusToast, useStatus } from "../ui";

const FAILED = "परिवर्तन सुरक्षित गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।";

function NoticeForm({
  notice,
  onDone,
  onCancel,
}: {
  notice: Notice | null;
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
        if (image) data.set("image", await prepareNoticeImage(image));
        const result = await saveNotice(null, data);
        if (result.ok) onDone(result.message);
        else setError(result.error);
      } catch {
        setError(FAILED);
      }
    });
  }

  return (
    <form className="admin-form" method="post" onSubmit={onSubmit}>
      {notice ? <input name="id" type="hidden" value={notice.id} /> : null}
      <div className="admin-field">
        <label htmlFor="notice-title">
          शीर्षक<b aria-hidden="true"> *</b>
        </label>
        <input
          data-autofocus
          defaultValue={notice?.title}
          id="notice-title"
          maxLength={L.titleMax}
          name="title"
          required
          type="text"
        />
      </div>
      <div className="admin-field">
        <label htmlFor="notice-summary">
          छोटो विवरण<b aria-hidden="true"> *</b>
        </label>
        <textarea
          aria-describedby="notice-summary-hint"
          defaultValue={notice?.summary}
          id="notice-summary"
          maxLength={L.summaryMax}
          name="summary"
          required
          rows={3}
        />
        <p className="admin-hint" id="notice-summary-hint">
          गृहपृष्ठको स्लाइडरमा देखिन्छ। सूचना पृष्ठमा यसपछि थप विवरण जोडिन्छ।
        </p>
      </div>
      <div className="admin-field">
        <label htmlFor="notice-body">थप विवरण</label>
        <textarea
          aria-describedby="notice-body-hint"
          defaultValue={notice?.body}
          id="notice-body"
          maxLength={L.bodyMax}
          name="body"
          rows={5}
        />
        <p className="admin-hint" id="notice-body-hint">
          सूचना पृष्ठमा मात्र देखिन्छ (ऐच्छिक)।
        </p>
      </div>
      <div className="admin-field">
        <label htmlFor="notice-details">मुख्य बुँदाहरू</label>
        <textarea
          aria-describedby="notice-details-hint"
          defaultValue={notice?.details.join("\n")}
          id="notice-details"
          name="details"
          rows={4}
        />
        <p className="admin-hint" id="notice-details-hint">
          प्रत्येक बुँदा नयाँ लाइनमा लेख्नुहोस् (बढीमा {toNepaliDigits(L.detailsMaxLines)})। &ldquo;थप हेर्नुहोस्&rdquo; थिच्दा देखिन्छ।
        </p>
      </div>
      <ImagePicker
        currentSrc={notice?.image}
        hint={notice ? "नयाँ फोटो छानेमा पुरानो फोटो बदलिन्छ। फोटो स्वतः सानो बनाइन्छ।" : "४:३ अनुपातको फोटो राम्रो देखिन्छ। फोटो स्वतः सानो बनाइन्छ।"}
        id="notice-image"
        label="फोटो"
        onChange={setImage}
        required={!notice}
      />
      <p className="admin-alert admin-alert--error" hidden={!error} role="alert">
        {error}
      </p>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" onClick={onCancel} type="button">
          रद्द गर्नुहोस्
        </button>
        <button className="btn btn--primary" disabled={pending} type="submit">
          {pending ? "सुरक्षित गर्दै…" : notice ? "परिवर्तन सुरक्षित गर्नुहोस्" : "सूचना थप्नुहोस्"}
        </button>
      </div>
    </form>
  );
}

export function NoticesManager({ notices, page, pages }: { page: number; pages: number; notices: Notice[] }) {
  const [editing, setEditing] = useState<Notice | "new" | null>(null);
  const [deleting, setDeleting] = useState<Notice | null>(null);
  const [status, setStatus] = useStatus();
  const [pending, startTransition] = useTransition();

  const run = (action: () => Promise<{ ok: boolean; message?: string; error?: string }>, after?: () => void) =>
    startTransition(async () => {
      try {
        const r = await action();
        if (r.ok && r.message) setStatus({ ok: true, text: r.message });
        if (!r.ok) setStatus({ ok: false, text: r.error ?? FAILED });
        after?.();
      } catch {
        setStatus({ ok: false, text: FAILED });
      }
    });

  return (
    <>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">सामग्री</p>
          <h1>सूचना / स्लाइडर</h1>
          <p>यहाँका सूचनाहरू गृहपृष्ठको स्लाइडर र सूचना पृष्ठमा मात्र, यही क्रममा देखिन्छन्। गृहपृष्ठको ‘सहकारीका सिद्धान्तहरू’ प्यानलमा असर पर्दैन।</p>
        </div>
        <div className="admin-page-header__actions">
          <a className="btn btn--outline" href="/notices" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={18} /> सूचना पृष्ठ
          </a>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> नयाँ सूचना
          </button>
        </div>
      </header>

      {notices.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>अहिले कुनै सूचना छैन। गृहपृष्ठमा स्लाइडर देखिँदैन।</p>
          <button className="btn btn--primary" onClick={() => setEditing("new")} type="button">
            <Plus aria-hidden size={18} /> पहिलो सूचना थप्नुहोस्
          </button>
        </div>
      ) : (
        <ol className="notice-list" aria-busy={pending}>
          {notices.map((n, i) => (
            <li className="admin-card notice-row" key={n.id}>
              <span className="notice-row__order" aria-hidden="true">
                {toNepaliDigits(i + 1)}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="notice-row__image" loading="lazy" src={n.image} />
              <div className="notice-row__text">
                <h2>{n.title}</h2>
                <p>{n.summary}</p>
                {n.details.length ? (
                  <span className="admin-badge">{toNepaliDigits(n.details.length)} बुँदा</span>
                ) : null}
              </div>
              <div className="notice-row__actions">
                <div className="notice-row__order-buttons">
                  <button
                    aria-label={`"${n.title}" माथि सार्नुहोस्`}
                    className="icon-btn"
                    disabled={pending || (page === 1 && i === 0)}
                    onClick={() => run(() => moveNotice(n.id, "up"))}
                    type="button"
                  >
                    <ArrowUp aria-hidden size={18} />
                  </button>
                  <button
                    aria-label={`"${n.title}" तल सार्नुहोस्`}
                    className="icon-btn"
                    disabled={pending || (page === pages && i === notices.length - 1)}
                    onClick={() => run(() => moveNotice(n.id, "down"))}
                    type="button"
                  >
                    <ArrowDown aria-hidden size={18} />
                  </button>
                </div>
                <button className="btn btn--tint btn--sm" onClick={() => setEditing(n)} type="button">
                  <Pencil aria-hidden size={16} /> सम्पादन
                </button>
                <button className="btn btn--danger-soft btn--sm" onClick={() => setDeleting(n)} type="button">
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
        title={editing === "new" ? "नयाँ सूचना" : "सूचना सम्पादन"}
        wide
      >
        <NoticeForm
          notice={editing === "new" ? null : editing}
          onCancel={() => setEditing(null)}
          onDone={(message) => {
            setEditing(null);
            setStatus({ ok: true, text: message });
          }}
        />
      </AdminDialog>

      <ConfirmDialog
        confirmLabel="हटाउनुहोस्"
        message={deleting ? `"${deleting.title}" गृहपृष्ठ र सूचना पृष्ठबाट हटाइनेछ। यो फिर्ता गर्न सकिँदैन।` : ""}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && run(() => deleteNotice(deleting.id), () => setDeleting(null))}
        open={deleting !== null}
        pending={pending}
        title="सूचना हटाउने?"
      />

      <StatusToast onDismiss={() => setStatus(null)} status={status} />
    </>
  );
}
