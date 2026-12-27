"use client";

import { useState, useTransition } from "react";
import { savePolicy } from "@/app/admin/(panel)/pages/actions";
import RichText from "./RichText";

export default function PolicyForm({ slug, title, initial }: { slug: string; title: string; initial: string }) {
  const [html, setHtml] = useState(initial);
  const [message, setMessage] = useState("");
  const [saving, startSaving] = useTransition();
  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <RichText label={`${title} text`} initial={initial} onChange={setHtml} />
      <button type="button" className="btn" disabled={saving} aria-busy={saving}
        onClick={() => startSaving(async () => setMessage(await savePolicy(slug, html)))}>
        {saving ? "Saving…" : "Save"}
      </button>
      {message && <p role="status" className="font-bold">{message}</p>}
    </section>
  );
}
