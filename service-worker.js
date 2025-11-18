// version 4.1 - icon update

self.addEventListener("install", (event) => {
  console.log("Service Worker Installed - v4.1");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker Activated - v4.1");
  clients.claim();
});

self.addEventListener("fetch", (event) => {
  // required for PWA → APK
});
