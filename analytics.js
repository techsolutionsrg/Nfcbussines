(() => {
  'use strict';

  const GA_MEASUREMENT_ID = 'G-8N97KKVB2X';

  function loadGoogleAnalytics() {
    if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: window.location.pathname + window.location.search,
      send_page_view: true
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }

  window.nfcTrackEvent = function nfcTrackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  };

  document.addEventListener('click', (event) => {
    const trackedEl = event.target.closest('[data-ga-event]');
    if (!trackedEl) return;

    const eventName = trackedEl.getAttribute('data-ga-event');
    const eventLabel = trackedEl.getAttribute('data-ga-label') || trackedEl.textContent.trim();
    const eventCategory = trackedEl.getAttribute('data-ga-category') || 'engagement';

    window.nfcTrackEvent(eventName, {
      event_category: eventCategory,
      event_label: eventLabel
    });
  });

  loadGoogleAnalytics();
})();
