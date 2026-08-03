/* Service worker registration, kept in its own file so index.html carries no
   inline script and the CSP can stay script-src 'self' with no unsafe-inline.
   Failure here is non-fatal: the app works online without a service worker. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function (e) {
      console.warn('[cc] service worker registration failed', e);
    });
  });
})();
