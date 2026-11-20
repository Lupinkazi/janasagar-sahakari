"use server";

import { redirect } from "next/navigation";
import { isSameOriginRequest, signIn } from "@/lib/server/auth";

export type LoginState = { error: string; email: string } | null;

const MSG = {
  invalid: "इमेल वा पासवर्ड मिलेन। कृपया फेरि प्रयास गर्नुहोस्।",
  locked: "धेरै पटक गलत प्रयास भयो। कृपया १५ मिनेटपछि फेरि प्रयास गर्नुहोस्।",
  misconfigured: "लगइन अहिले उपलब्ध छैन। कृपया वेबसाइट व्यवस्थापकलाई सम्पर्क गर्नुहोस्।",
  blocked: "यो अनुरोध स्वीकार गर्न सकिएन। कृपया पृष्ठ रिफ्रेस गरेर फेरि प्रयास गर्नुहोस्।",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const emailRaw = form.get("email");
  const passwordRaw = form.get("password");
  const email = typeof emailRaw === "string" ? emailRaw.trim().slice(0, 254) : "";

  if (!(await isSameOriginRequest())) return { error: MSG.blocked, email };

  // Same message for malformed and wrong credentials, so nothing is revealed.
  if (
    !EMAIL.test(email) ||
    typeof passwordRaw !== "string" ||
    passwordRaw.length === 0 ||
    passwordRaw.length > 256
  ) {
    return { error: MSG.invalid, email };
  }

  const result = await signIn(email, passwordRaw);
  if (result === "ok") redirect("/admin");
  return { error: MSG[result], email };
}
