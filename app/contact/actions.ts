"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { getEnv } from "../../lib/server/env";
import { LIMITS, parseContact, toLatinDigits } from "./validation";

export type SendResult = { ok: true } | { ok: false; error: string };

const MSG = {
  invalid: "कृपया सबै अनिवार्य क्षेत्र सही रूपमा भर्नुहोस्।",
  tooMany: "धेरै सन्देश पठाइयो। कृपया केही समयपछि फेरि प्रयास गर्नुहोस्।",
  failed: "सन्देश पठाउन सकिएन। कृपया केही समयपछि फेरि प्रयास गर्नुहोस्।",
  blocked: "यो अनुरोध स्वीकार गर्न सकिएन। कृपया पृष्ठ रिफ्रेस गरेर फेरि प्रयास गर्नुहोस्।",
};

// Rate limits, kept in memory per server instance (a light guard, not a strict cap):
// 5 per 10 minutes per IP, and 80 per day overall to protect the Resend quota.
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX = 5;
const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_MAX = 80;
const ipHits = new Map<string, number[]>();
let dayHits: number[] = [];

function overLimit(ip: string) {
  const now = Date.now();
  dayHits = dayHits.filter((t) => now - t < DAY_MS);
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);
  if (recent.length >= IP_MAX || dayHits.length >= DAY_MAX) return true;
  recent.push(now);
  dayHits.push(now);
  ipHits.set(ip, recent);
  if (ipHits.size > 5000) ipHits.clear();
  return false;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function sendContactEmail(formData: FormData): Promise<SendResult> {
  const h = await headers();

  // Fetch Metadata: only accept requests made by this site's own pages.
  // (Next.js also rejects Server Action calls whose Origin doesn't match the host.)
  const site = h.get("sec-fetch-site");
  if (site && site !== "same-origin") return { ok: false, error: MSG.blocked };

  // Bot traps: the hidden field must stay empty, and the form can't be filled instantly.
  // Bots get a fake success so they don't learn what tripped them.
  if (String(formData.get("company") ?? "") !== "") return { ok: true };
  const startedAt = Number(formData.get("startedAt"));
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < LIMITS.minFillMs || elapsed > DAY_MS) {
    return { ok: true };
  }

  if (formData.get("contactMethod") !== "gmail") return { ok: false, error: MSG.invalid };

  const input = parseContact(formData);
  if (!input) return { ok: false, error: MSG.invalid };

  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (overLimit(ip)) return { ok: false, error: MSG.tooMany };

  // Cloudflare secrets are request-time bindings. Keep process.env as a local
  // Next.js fallback so the same action works with `.env.local` during dev.
  const runtimeEnv = await getEnv();
  const apiKey = runtimeEnv.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const from = runtimeEnv.CONTACT_FROM_EMAIL ?? process.env.CONTACT_FROM_EMAIL;
  const to = runtimeEnv.CONTACT_TO_EMAIL ?? process.env.CONTACT_TO_EMAIL ?? "janasagar.1@gmail.com";
  if (!apiKey || !from || !to) {
    console.error("Contact form: email settings are missing");
    return { ok: false, error: MSG.failed };
  }

  const rows: [string, string][] = [
    ["नाम", input.name],
    ["मोबाइल", toLatinDigits(input.mobile)],
    ...(input.email ? ([["इमेल", input.email]] as [string, string][]) : []),
    ["विषय", input.subject],
  ];

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", input.message].join("\n");
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;color:#18343b">
      <h2 style="margin:0 0 12px">वेबसाइटबाट नयाँ सन्देश</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="font-weight:700;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:16px 0 4px;font-weight:700">सन्देश</p>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(input.message)}</p>
    </div>`;

  try {
    // clean() already removed line breaks from single-line fields, so none can inject headers.
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: [to],
      subject: `वेबसाइट सम्पर्क: ${input.subject} — ${input.name}`,
      text,
      html,
      ...(input.email ? { replyTo: input.email } : {}),
    });
    if (error) {
      // Log only the error type, never the visitor's details.
      console.error("Contact form: Resend error", error.name);
      return { ok: false, error: MSG.failed };
    }
    return { ok: true };
  } catch (err) {
    console.error("Contact form: send failed", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: MSG.failed };
  }
}
