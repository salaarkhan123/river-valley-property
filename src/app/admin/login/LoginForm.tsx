"use client";

import { submitWithoutReset } from "@/lib/submit";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const initial: LoginState = { error: "", email: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-4">
      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          className="input mt-1.5"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="input mt-1.5"
        />
      </div>
      {state.error ? (
        <p className="rounded-lg bg-danger-50 px-3 py-2 text-sm text-danger" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
