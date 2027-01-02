const NAME = "calc-v1";
const FILES = ["./", "index.html", "Calculator.css", "Calculator.js", "manifest.json"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) {
    return c.addAll(FILES);
  }));
});

self.addEventListener("fetch", function (e) {
  e.respondWith(fetch(e.request).catch(function () {
    return caches.match(e.request, { ignoreSearch: true });
  }));
});