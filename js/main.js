// Shared behavior for every page: mobile nav toggle, footer year, PWA install/service worker.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  var yearEl = document.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      var swUrl = new URL('service-worker.js', document.baseURI);
      navigator.serviceWorker.register(swUrl).catch(function () {
        // Offline support is a progressive enhancement; failing silently is fine.
      });
    });
  }
})();
