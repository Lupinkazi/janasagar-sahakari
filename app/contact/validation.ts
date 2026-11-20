// Contact form rules, shared by the browser (for helpful messages) and the server
// (the real gatekeeper). Browser checks are for UX only; the server re-checks everything.

export const SUBJECTS = ["जिज्ञासा", "सुझाव", "गुनासो", "सेवा सम्बन्धी", "अन्य"] as const;

export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 2000,
  maxLinks: 2,
  // A person can't read and fill the form this fast; bots usually do.
  minFillMs: 3000,
} as const;

// HTML `pattern` strings (the browser anchors them and applies the `v` flag).
export const NAME_PATTERN = "[\\p{L}\\p{M}\\s.'\\-]+"; // any script's letters, incl. Devanagari marks
export const MOBILE_PATTERN = "[9९][78७८][0-9०-९]{8}";

// "u" (not "v") so this module also loads in browsers older than the v flag.
const NAME_RE = new RegExp(`^(?:${NAME_PATTERN})$`, "u");
const MOBILE_RE = new RegExp(`^(?:${MOBILE_PATTERN})$`, "u");
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const LINK_RE = /(?:https?:\/\/|www\.)/gi;

// Control characters (except tab/newline) and invisible direction/zero-width marks that can
// hide or reorder text. ZWNJ/ZWJ (U+200C/U+200D) are kept: Nepali spelling uses them.
const UNSAFE_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

/** Unicode-normalises and strips unsafe characters. `multiline` keeps line breaks. */
export function clean(value: unknown, multiline = false) {
  let s = String(value ?? "").normalize("NFC").replace(UNSAFE_CHARS, "");
  s = multiline ? s.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim();
}

export type ContactInput = {
  name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
};

/** Returns the cleaned input, or null if anything is out of bounds. */
export function parseContact(data: FormData): ContactInput | null {
  const input = {
    name: clean(data.get("name")),
    mobile: clean(data.get("mobile")),
    email: clean(data.get("email")).toLowerCase(),
    subject: clean(data.get("subject")),
    message: clean(data.get("message"), true),
  };

  const ok =
    input.name.length >= LIMITS.nameMin &&
    input.name.length <= LIMITS.nameMax &&
    NAME_RE.test(input.name) &&
    MOBILE_RE.test(input.mobile) &&
    (input.email === "" || (input.email.length <= LIMITS.emailMax && EMAIL_RE.test(input.email))) &&
    (SUBJECTS as readonly string[]).includes(input.subject) &&
    input.message.length >= LIMITS.messageMin &&
    input.message.length <= LIMITS.messageMax &&
    (input.message.match(LINK_RE)?.length ?? 0) <= LIMITS.maxLinks;

  return ok ? input : null;
}

const nepaliDigits = "०१२३४५६७८९";
export const toLatinDigits = (s: string) =>
  s.replace(/[०-९]/g, (d) => String(nepaliDigits.indexOf(d)));
