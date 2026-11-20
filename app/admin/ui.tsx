"use client";

import { CircleCheck, TriangleAlert, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

/** Native modal <dialog>: the browser handles focus, Esc, the backdrop and the inert page. */
export function AdminDialog({
  open,
  onClose,
  title,
  description,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // React's autoFocus fires before showModal() and doesn't set the HTML attribute,
      // so move focus to the marked control once the dialog is open.
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      aria-describedby={description ? descId : undefined}
      aria-labelledby={titleId}
      className={`admin-dialog${wide ? " admin-dialog--wide" : ""}`}
      onClose={onClose}
      ref={ref}
    >
      <header className="admin-dialog__header">
        <div>
          <h2 id={titleId}>{title}</h2>
          {description ? <p id={descId}>{description}</p> : null}
        </div>
        <button aria-label="बन्द गर्नुहोस्" className="icon-btn" onClick={onClose} type="button">
          <X aria-hidden size={20} />
        </button>
      </header>
      {/* Mounted only while open, so each opening starts with a fresh form. */}
      {open ? <div className="admin-dialog__body">{children}</div> : null}
    </dialog>
  );
}

/** Confirmation for destructive actions; the safe choice has focus first. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  pending,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  pending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <AdminDialog description={message} onClose={onClose} open={open} title={title}>
      <div className="admin-dialog__actions">
        <button className="btn btn--outline" data-autofocus onClick={onClose} type="button">
          रद्द गर्नुहोस्
        </button>
        <button className="btn btn--danger" disabled={pending} onClick={onConfirm} type="button">
          {pending ? "हटाउँदै…" : confirmLabel}
        </button>
      </div>
    </AdminDialog>
  );
}

export type StatusMessage = { ok: boolean; text: string } | null;

/** Short-lived status message announced to screen readers. */
export function useStatus() {
  const [status, setStatus] = useState<StatusMessage>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((next: StatusMessage) => {
    clearTimeout(timer.current);
    setStatus(next);
    if (next?.ok) timer.current = setTimeout(() => setStatus(null), 4000);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return [status, show] as const;
}

export function StatusToast({ status, onDismiss }: { status: StatusMessage; onDismiss: () => void }) {
  return (
    <div aria-live="polite" className="admin-toast-region" role="status">
      {status ? (
        <div className={`admin-toast ${status.ok ? "admin-toast--ok" : "admin-toast--error"}`}>
          {status.ok ? <CircleCheck aria-hidden size={20} /> : <TriangleAlert aria-hidden size={20} />}
          <span>{status.text}</span>
          <button aria-label="सन्देश बन्द गर्नुहोस्" className="icon-btn icon-btn--sm" onClick={onDismiss} type="button">
            <X aria-hidden size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** File picker with a local preview of the chosen image. */
export function ImagePicker({
  id,
  label,
  hint,
  required,
  currentSrc,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  required?: boolean;
  currentSrc?: string;
  onChange: (file: File | null) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const shown = preview ?? currentSrc;
  return (
    <div className="admin-field">
      <label htmlFor={id}>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
      </label>
      <div className="image-picker">
        <div className="image-picker__preview">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" src={shown} />
          ) : (
            <span>फोटो छानिएको छैन</span>
          )}
        </div>
        <div className="image-picker__control">
          <input
            accept="image/jpeg,image/png,image/webp"
            aria-describedby={`${id}-hint`}
            id={id}
            onChange={(e) => {
              const file = e.currentTarget.files?.[0] ?? null;
              setPreview(file ? URL.createObjectURL(file) : null);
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
