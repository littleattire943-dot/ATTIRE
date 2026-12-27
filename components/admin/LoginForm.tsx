"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="space-y-3">
      <label className="block">
        <span className="label">Email</span>
        <input className="input" name="email" type="email" autoComplete="username" required />
      </label>
      <label className="block">
        <span className="label">Password</span>
        <input className="input" name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      <button className="btn w-full" disabled={pending} aria-busy={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
