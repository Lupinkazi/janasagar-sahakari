"use server";

import { redirect } from "next/navigation";
import { isSameOriginRequest, signIn } from "@/lib/server/auth";

export type LoginState = { error: string; email: string } | null;

const MSG = {
  invalid: "Incorrect email or password. Please try again.",
  locked: "Too many attempts. Try again in 15 minutes.",
  misconfigured: "Sign-in is unavailable. Contact the website administrator.",
  blocked: "Refresh the page and try signing in again.",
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
