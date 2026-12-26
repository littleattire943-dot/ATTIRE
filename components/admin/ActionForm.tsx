"use client";

import { startTransition, useActionState } from "react";

// Shows the server's message and keeps what you typed.
export default function ActionForm({ action, children }: {
  action: (prev: string, form: FormData) => Promise<string>;
  children: React.ReactNode;
}) {
  const [message, run, pending] = useActionState(action, "");
  return (
    <form className="card space-y-3" onSubmit={(e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      startTransition(() => run(data));
    }}>
      {children}
      <button className="btn w-full" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
      {message && <p role="status" className="font-bold">{message}</p>}
    </form>
  );
}
