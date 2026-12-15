"use client";

import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Slide } from "@/lib/server/slides";
import { addSlide, changeSlide } from "../actions";
import { prepareSlideImage } from "../image-tools";
import { AD_LIMITS } from "../limits";
import { ConfirmDialog, StatusToast, useStatus } from "../ui";

type Props = { slides: Slide[]; offset: number; hasMore: boolean };

export function SlidesManager({ slides, offset, hasMore }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [deleting, setDeleting] = useState<Slide | null>(null);
  const [status, show] = useStatus();

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const files = Array.from(form.querySelector("input")?.files ?? []);
    if (!files.length || busy) return;
    setBusy(true);
    show(null);
    const failed: string[] = [];
    try {
      // One resized image per request keeps large selections below the action body limit.
      for (const [i, file] of files.entries()) {
        setProgress(`Uploading ${i + 1} of ${files.length}…`);
        try {
          const data = new FormData();
          data.set("image", await prepareSlideImage(file));
          const result = await addSlide(data);
          if (!result.ok) failed.push(file.name);
        } catch {
          failed.push(file.name);
        }
      }
      const added = files.length - failed.length;
      show({
        ok: !failed.length,
        text: failed.length
          ? `Added ${added} of ${files.length}. Failed: ${failed.slice(0, 3).join(", ")}${failed.length > 3 ? "…" : ""}`
          : `Added ${added} ${added === 1 ? "image" : "images"} to the slideshow.`,
      });
      form.reset();
      router.refresh();
    } finally {
      setBusy(false);
      setProgress("");
    }
  }

  async function update(id: number, action: "up" | "down" | "delete" | "alt", text?: string) {
    if (busy) return;
    setBusy(true);
    try {
      const result = await changeSlide(id, action, text);
      show({ ok: result.ok, text: result.ok ? result.message : result.error });
      if (result.ok) setDeleting(null);
    } catch {
      show({ ok: false, text: "Unable to confirm the change. Refresh and try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="admin-card slide-upload" onSubmit={upload}>
        <label htmlFor="slide-files"><strong>Add images</strong></label>
        <p className="admin-hint">Select one or more photos. Use 16:9 landscape images for the best fit. Uploads are published immediately.</p>
        <input id="slide-files" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple required disabled={busy} />
        <button className="btn btn--primary" disabled={busy} type="submit" aria-live="polite">{progress || "Upload images"}</button>
      </form>
      {!slides.length && <p>No slides yet. The slideshow is hidden until you add an image.</p>}
      {slides.map((slide, i) => {
        const number = offset + i + 1;
        return (
          <article className="admin-card slide-row" key={slide.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt={slide.alt} loading="lazy" />
            <form onSubmit={(event) => {
              event.preventDefault();
              void update(slide.id, "alt", String(new FormData(event.currentTarget).get("alt")));
            }}>
              <label htmlFor={`alt-${slide.id}`}>Slide {number} · Alt text</label>
              <input id={`alt-${slide.id}`} name="alt" defaultValue={slide.alt} maxLength={AD_LIMITS.altMax} disabled={busy} />
              <div className="slide-tools">
                <button className="btn btn--outline" disabled={busy} type="submit">Save text</button>
                <button type="button" className="icon-btn" aria-label={`Move slide ${number} up`} disabled={busy || number === 1} onClick={() => update(slide.id, "up")}><ArrowUp /></button>
                <button type="button" className="icon-btn" aria-label={`Move slide ${number} down`} disabled={busy || (!hasMore && i === slides.length - 1)} onClick={() => update(slide.id, "down")}><ArrowDown /></button>
                <button type="button" className="icon-btn" aria-label={`Delete slide ${number}`} disabled={busy} onClick={() => setDeleting(slide)}><Trash2 /></button>
              </div>
            </form>
          </article>
        );
      })}
      <ConfirmDialog
        title="Delete slide?"
        message="This will permanently remove the image from the homepage slideshow and storage."
        confirmLabel="Delete"
        open={deleting !== null}
        pending={busy}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && update(deleting.id, "delete")}
      />
      <StatusToast status={status} onDismiss={() => show(null)} />
    </>
  );
}
