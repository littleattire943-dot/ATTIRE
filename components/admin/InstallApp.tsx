"use client";

import { useEffect, useState } from "react";

type InstallEvent = Event & { prompt: () => Promise<void> };

// Android can fire this before the page is ready, so it is caught as early as possible.
let saved: InstallEvent | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    saved = e as InstallEvent;
    window.dispatchEvent(new Event("admin-can-install"));
  });
}

export default function InstallApp() {
  const [phone, setPhone] = useState<"ios" | "android" | null>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    navigator.serviceWorker?.register("/admin-sw.js", { scope: "/admin" }).catch(() => {});
    const installed = window.matchMedia("(display-mode: standalone)").matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const agent = navigator.userAgent;
    const ios = /iphone|ipad|ipod/i.test(agent);
    let closed = false;
    try { closed = sessionStorage.getItem("admin-install-closed") === "1"; } catch {}
    if (installed || closed || !(ios || /android/i.test(agent))) return;
    setPhone(ios ? "ios" : "android");
    const ready = () => setCanInstall(true);
    const done = () => setPhone(null);
    if (saved) ready();
    window.addEventListener("admin-can-install", ready);
    window.addEventListener("appinstalled", done);
    return () => {
      window.removeEventListener("admin-can-install", ready);
      window.removeEventListener("appinstalled", done);
    };
  }, []);

  if (!phone) return null;

  async function install() {
    await saved?.prompt();
    saved = null;
    setCanInstall(false);
  }

  return (
    <aside aria-label="Install admin app" className="mx-auto max-w-5xl px-4 pt-3">
      <div className="card space-y-2">
        <p className="font-bold">Install the Admin app on this phone</p>
        {canInstall ? <button type="button" className="btn w-full" onClick={install}>Install app</button>
          : phone === "ios"
            ? <p className="text-sm">Open this page in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</p>
            : <p className="text-sm">Open this page in <b>Chrome</b>, tap the <b>⋮</b> menu, then <b>Install app</b> or <b>Add to Home screen</b>.</p>}
        <p className="text-sm text-mocha">After signing in, choose <b>Save password</b> if your phone asks.</p>
        <button type="button" className="min-h-11 font-bold underline" onClick={() => {
          try { sessionStorage.setItem("admin-install-closed", "1"); } catch {}
          setPhone(null);
        }}>Not now</button>
      </div>
    </aside>
  );
}
