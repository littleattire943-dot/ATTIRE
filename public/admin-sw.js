// Admin app only. Nothing is cached, so orders and stock are always live and
// private pages are never stored on the phone.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<meta name="viewport" content="width=device-width"><p style="font:18px sans-serif;padding:24px">No internet. Connect and open the app again.</p>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  )));
});
