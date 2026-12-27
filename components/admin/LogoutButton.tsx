"use client";

import { useFormStatus } from "react-dom";

export default function LogoutButton() {
  const { pending } = useFormStatus();
  return <button className="min-h-11 px-3 font-bold underline" disabled={pending} aria-busy={pending}>Log out</button>;
}
