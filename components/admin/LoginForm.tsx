"use client";

import { useActionState, useEffect, useRef } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  const email = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try { if (email.current && !email.current.value) email.current.value = localStorage.getItem("admin-email") ?? ""; } catch {}
  }, []);
  return (
    <form action={action} className="space-y-3">
      <label className="block">
        <span className="label">Email</span>
        <input ref={email} id="email" className="input" name="email" type="email" autoComplete="username" required
          onChange={(e) => { try { localStorage.setItem("admin-email", e.target.value); } catch {} }} />
      </label>
      <label className="block">
        <span className="label">Password</span>
        <input id="password" className="input" name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      <button className="btn w-full" disabled={pending} aria-busy={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
