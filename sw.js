// Opens the copies stored on the device, so the game starts without internet: Sunny Meadow, and Evermore behind its own address. app.js stores them and replaces them with new versions.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", (e) => {
  const page = e.request.url.split(/[?#]/)[0].endsWith("/evermore.html") ? "evermore.html" : "./";
  if (e.request.mode === "navigate") e.respondWith(caches.match(page).then((game) => game || fetch(e.request)).catch(() => caches.match("./"))); // Evermore not stored yet and no internet: back to the meadow
});
