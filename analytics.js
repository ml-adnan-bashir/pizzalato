(() => {
  'use strict';

  if (window.__pizzalatoAnalyticsInstalled ||
      !['https://pizzalato.pk', 'https://www.pizzalato.pk'].includes(location.origin)) return;
  window.__pizzalatoAnalyticsInstalled = true;

  const endpoint = 'https://portfolio-visit-reports.ml-adnan-bashir.chatgpt.site/collect';
  const target = 'https://pizzalato.pk' + location.pathname.replace(/\/index\.html$/i, '/');
  const label = document.body.dataset.page === 'restaurant' || /\/full-site\.html$/i.test(location.pathname)
    ? 'Pizzalato — Menu interactions'
    : 'Pizzalato — Coming soon interactions';
  let forwardedControl = null;
  let clearForwardedControl;

  function eventId() {
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  async function record() {
    // One anonymous event ID is reused if delivery needs a retry.
    const body = new URLSearchParams({id: eventId(), kind: 'link', target, label});
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST', body, keepalive: true, credentials: 'omit',
          referrerPolicy: 'no-referrer', cache: 'no-store',
          ...(typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
            ? {signal: AbortSignal.timeout(8000)} : {})
        });
        if (response.ok) return;
        if (response.status < 500 && response.status !== 429) return;
      } catch { /* Retry once with the same ID; the collector deduplicates it. */ }
    }
  }

  function activated(event) {
    if (!event.isTrusted || (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0)) return;

    // A label's default action can dispatch a second trusted click to its input.
    // Suppress only that associated control within this task, never nearby clicks.
    if (event.type === 'click' && forwardedControl &&
        (event.target === forwardedControl || forwardedControl.contains?.(event.target))) {
      forwardedControl = null;
      clearTimeout(clearForwardedControl);
      return;
    }
    if (event.type === 'click') {
      const element = event.target?.nodeType === 3 ? event.target.parentElement : event.target;
      const control = element?.closest?.('label')?.control;
      if (control && element !== control && !control.contains?.(element)) {
        forwardedControl = control;
        clearTimeout(clearForwardedControl);
        clearForwardedControl = setTimeout(() => { forwardedControl = null; }, 0);
      }
    }
    void record();
  }

  document.addEventListener('click', activated, true);
  document.addEventListener('auxclick', activated, true);
})();

