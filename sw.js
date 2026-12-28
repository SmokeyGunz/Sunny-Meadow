// Opens the copy of the game stored on the device, so it starts without internet. app.js stores that copy and replaces it with new versions.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", (e) => {
  if (e.request.mode === "navigate") e.respondWith(caches.match("./").then((game) => game || fetch(e.request)));
});
