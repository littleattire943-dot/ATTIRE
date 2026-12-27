"use client";

import { useFormStatus } from "react-dom";

function Submit({ name }: { name: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} aria-busy={pending} aria-label={`Delete ${name}`} className="min-h-11 px-3 font-bold text-red-700">
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}

export default function DeleteButton({ action, id, name }: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  name: string;
}) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(`Delete "${name}"? This cannot be undone.`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <Submit name={name} />
    </form>
  );
}
