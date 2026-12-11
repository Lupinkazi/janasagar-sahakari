"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import type { FormEvent } from "react";
import { sendContactEmail } from "./actions";
import {
  LIMITS,
  MOBILE_PATTERN,
  NAME_PATTERN,
  SUBJECTS as subjects,
  clean,
  toLatinDigits,
} from "./validation";

const contactMethods = [
  { value: "whatsapp", label: "व्हाट्सएप (WhatsApp)" },
  { value: "gmail", label: "जीमेल (Gmail)" },
];

// WhatsApp messages go here; emails are sent by the server (see actions.ts).
const WHATSAPP_NUMBER = "9779820114843"; // ९८२०११४८४३, with Nepal's country code

function buildMessage(data: FormData) {
  const get = (k: string) => clean(data.get(k));
  const lines = [`नाम: ${get("name")}`, `मोबाइल: ${toLatinDigits(get("mobile"))}`];
  if (get("email")) lines.push(`इमेल: ${get("email")}`);
  lines.push(`विषय: ${get("subject")}`, "", clean(data.get("message"), true));
  return lines.join("\n");
}

const toNepaliDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function isControl(el: EventTarget): el is Control {
  return (
    el instanceof HTMLInputElement ||
    el instanceof HTMLSelectElement ||
    el instanceof HTMLTextAreaElement
  );
}

// Mirror the CSS :user-invalid state into aria-invalid / aria-describedby so that
// assistive tech hears the error only after the user has interacted with the field.
function syncAria(el: Control) {
  const errorId = el.dataset.error;
  let invalid = false;
  try {
    invalid = el.matches(":user-invalid");
  } catch {
    invalid = false;
  }
  el.setAttribute("aria-invalid", invalid ? "true" : "false");
  if (errorId) {
    if (invalid) el.setAttribute("aria-describedby", errorId);
    else el.removeAttribute("aria-describedby");
  }
}

function Field({
  id,
  label,
  required = false,
  full = false,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  full?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`contact-form__field${full ? " contact-form__field--full" : ""}`}>
      <label className="contact-form__label" htmlFor={id}>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
        {hint ? <small> ({hint})</small> : null}
      </label>
      {children}
      {error ? (
        <p className="contact-form__error" id={`${id}-error`}>
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // When the visitor first saw the form; the server rejects forms filled in under 3 s.
  // defaultValue (not value) so form.reset() keeps it.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.defaultValue = String(Date.now());
  }, []);

  // The browser only fires submit once every required field is valid.
  // Email: sent directly by the server. WhatsApp: opens pre-filled; the visitor presses Send.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("contactMethod") !== "gmail") {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(data))}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus(null);
    startTransition(async () => {
      try {
        const result = await sendContactEmail(data);
        if (result.ok) {
          form.reset();
          setStatus({ ok: true, text: "धन्यवाद! तपाईंको सन्देश पठाइयो। हामी छिट्टै सम्पर्क गर्नेछौं।" });
        } else {
          setStatus({ ok: false, text: result.error });
        }
      } catch {
        setStatus({ ok: false, text: "सन्देश पठाउन सकिएन। कृपया पृष्ठ रिफ्रेस गरेर फेरि प्रयास गर्नुहोस्।" });
      }
    });
  }

  const sync = (event: { target: EventTarget }) => {
    if (isControl(event.target)) syncAria(event.target);
  };

  return (
    <section aria-labelledby="contact-form-heading" className="content-section">
      <div className="content-section__inner">
        <div className="contact-intro">
          <h2 id="contact-form-heading">हामीसँग सम्पर्क गर्नुहोस्</h2>
          <p className="contact-intro__text">
            तपाईंको जिज्ञासा, सुझाव तथा प्रतिक्रियाका लागि हामीलाई सन्देश पठाउनुहोस्।
          </p>
          <p className="contact-intro__text">
            <b aria-hidden="true">*</b> चिन्ह भएका क्षेत्र अनिवार्य छन्।
          </p>
          <p className="contact-intro__text">
            तपाईंको विवरण यस सन्देशको जवाफ दिन मात्र प्रयोग गरिन्छ, अरू कसैलाई दिइँदैन।
          </p>
        </div>
        <form
          aria-labelledby="contact-form-heading"
          className="contact-form"
          method="post"
          onSubmit={handleSubmit}
          onBlur={sync}
          onChange={sync}
          onInput={sync}
          onInvalid={sync}
        >
          <Field id={id("name")} label="पूरा नाम" required error="कृपया अक्षरमा मात्र पूरा नाम लेख्नुहोस् (अङ्क वा चिन्ह बिना)।">
            <input
              autoCapitalize="words"
              autoComplete="name"
              data-error={id("name-error")}
              enterKeyHint="next"
              id={id("name")}
              maxLength={LIMITS.nameMax}
              minLength={LIMITS.nameMin}
              name="name"
              pattern={NAME_PATTERN}
              placeholder="जस्तै: राम बहादुर"
              required
              type="text"
            />
          </Field>
          <Field id={id("mobile")} label="मोबाइल नम्बर" required error="कृपया ९८ वा ९७ बाट सुरु हुने १० अङ्कको मोबाइल नम्बर लेख्नुहोस्।">
            <input
              autoComplete="tel-national"
              autoCorrect="off"
              data-error={id("mobile-error")}
              enterKeyHint="next"
              id={id("mobile")}
              inputMode="tel"
              maxLength={10}
              name="mobile"
              pattern={MOBILE_PATTERN}
              spellCheck={false}
              title="९८ वा ९७ बाट सुरु हुने १० अङ्कको मोबाइल नम्बर"
              placeholder="९८XXXXXXXX"
              required
              type="tel"
            />
          </Field>
          <Field id={id("email")} label="इमेल ठेगाना" hint="ऐच्छिक" error="कृपया मान्य इमेल ठेगाना लेख्नुहोस्।">
            <input
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              data-error={id("email-error")}
              enterKeyHint="next"
              id={id("email")}
              inputMode="email"
              maxLength={LIMITS.emailMax}
              name="email"
              spellCheck={false}
              placeholder="you@example.com"
              type="email"
            />
          </Field>
          <Field id={id("subject")} label="सम्पर्कको विषय" required error="कृपया विषय छान्नुहोस्।">
            <select data-error={id("subject-error")} defaultValue="" id={id("subject")} name="subject" required>
              <option disabled value="">
                विषय छान्नुहोस्
              </option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
          <Field
            full
            id={id("message")}
            label="तपाईंको सन्देश"
            required
            hint={`${toNepaliDigits(LIMITS.messageMin)}–${toNepaliDigits(LIMITS.messageMax)} अक्षर`}
            error={`कृपया कम्तीमा ${toNepaliDigits(LIMITS.messageMin)} अक्षरको सन्देश लेख्नुहोस्।`}
          >
            <textarea
              data-error={id("message-error")}
              id={id("message")}
              maxLength={LIMITS.messageMax}
              minLength={LIMITS.messageMin}
              name="message"
              placeholder="यहाँ आफ्नो सन्देश लेख्नुहोस्..."
              required
              rows={5}
            />
          </Field>
          <Field id={id("method")} label="सम्पर्कको माध्यम" required error="कृपया सम्पर्कको माध्यम छान्नुहोस्।">
            <select data-error={id("method-error")} defaultValue="" id={id("method")} name="contactMethod" required>
              <option disabled value="">
                माध्यम छान्नुहोस्
              </option>
              {contactMethods.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </Field>
          {/* Spam trap: hidden from people, often filled in by bots. */}
          <input
            aria-hidden="true"
            autoComplete="off"
            className="contact-form__trap"
            name="company"
            tabIndex={-1}
            type="text"
          />
          <input name="startedAt" ref={startedAtRef} type="hidden" />
          <button
            aria-disabled={pending}
            className="btn btn--primary contact-form__submit btn--slow-transition"
            disabled={pending}
            type="submit"
          >
            {pending ? "पठाउँदै..." : "सन्देश पठाउनुहोस्"}
          </button>
          <p
            aria-live="polite"
            className={`contact-form__status${status ? (status.ok ? " is-ok" : " is-error") : ""}`}
            role="status"
          >
            {status?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
