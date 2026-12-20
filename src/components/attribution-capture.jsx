'use client';

import { useEffect } from 'react';

export const ATTRIBUTION_KEY = 'mento_first_visit';

// Remembers how this visit started, for this browser tab only. No cookie is set.
export default function AttributionCapture() {
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      if (sessionStorage.getItem(ATTRIBUTION_KEY) && !q.has('utm_source')) return;
      const pick = (k) => q.get(k)?.slice(0, 150) || undefined;
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({
        utm_source: pick('utm_source'), utm_medium: pick('utm_medium'), utm_campaign: pick('utm_campaign'),
        gclid: q.has('gclid') || undefined,
        referrer: document.referrer.slice(0, 300) || undefined,
        landing: window.location.pathname.slice(0, 300),
      }));
    } catch {
      // Storage can be blocked. The enquiry is still saved, with its source not recorded.
    }
  }, []);
  return null;
}
