"use client";

import { Eye, EyeOff, LoaderCircle, LogIn, TriangleAlert } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, null);
  const [showPassword, setShowPassword] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);

  // After a failed attempt, put the cursor back in the password field.
  useEffect(() => {
    if (state?.error) passwordRef.current?.focus();
  }, [state]);

  return (
    <form
      action={formAction}
      aria-labelledby="login-heading"
      aria-describedby={state?.error ? "login-error" : undefined}
      className="admin-form login-form"
    >
      <div className="admin-field">
        <label htmlFor="email">इमेल (Gmail)</label>
        <input
          autoCapitalize="none"
          autoComplete="username"
          autoCorrect="off"
          // Re-applies the typed email after React resets the form on submit.
          defaultValue={state?.email ?? ""}
          key={state ? `email-${state.email}` : "email"}
          enterKeyHint="next"
          id="email"
          inputMode="email"
          maxLength={254}
          name="email"
          placeholder="admin@gmail.com"
          required
          spellCheck={false}
          type="email"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="current-password">पासवर्ड</label>
        <div className="password-input">
          <input
            autoComplete="current-password"
            enterKeyHint="done"
            id="current-password"
            maxLength={256}
            name="password"
            ref={passwordRef}
            required
            spellCheck={false}
            type={showPassword ? "text" : "password"}
          />
          <button
            aria-controls="current-password"
            aria-label={showPassword ? "पासवर्ड लुकाउनुहोस्" : "पासवर्ड देखाउनुहोस्"}
            aria-pressed={showPassword}
            className="password-input__toggle"
            onClick={() => setShowPassword((v) => !v)}
            type="button"
          >
            {showPassword ? <EyeOff aria-hidden size={20} /> : <Eye aria-hidden size={20} />}
          </button>
        </div>
      </div>

      <p className="admin-alert admin-alert--error" id="login-error" role="alert" hidden={!state?.error}>
        <TriangleAlert aria-hidden size={18} />
        <span>{state?.error}</span>
      </p>

      <button className="btn btn--primary admin-submit" disabled={pending} type="submit">
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="spin" size={18} /> जाँच गर्दै…
          </>
        ) : (
          <>
            <LogIn aria-hidden size={18} /> लगइन गर्नुहोस्
          </>
        )}
      </button>
    </form>
  );
}
