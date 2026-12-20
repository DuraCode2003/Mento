'use client';

import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';

const KEY = 'mento_analytics_choice';
const EVENT = 'mento-analytics-choice';
const OPEN = 'mento-analytics-open';
const subscribe = (cb) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };
const read = () => { try { return localStorage.getItem(KEY) || 'ask'; } catch { return 'no'; } };

function saveChoice(value, gaId) {
  try { localStorage.setItem(KEY, value); } catch { /* nothing to remember */ }
  if (gaId) window[`ga-disable-${gaId}`] = value !== 'yes';
  if (value !== 'yes') window.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied' });
  window.dispatchEvent(new Event(EVENT));
}

// Google Analytics loads only after the visitor agrees.
export default function Analytics({ gaId }) {
  const choice = useSyncExternalStore(subscribe, read, () => 'pending');
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const open = () => setSettingsOpen(true);
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, []);

  useEffect(() => {
    if (gaId) window[`ga-disable-${gaId}`] = choice !== 'yes';
  }, [choice, gaId]);

  if (!gaId) return null;

  const choose = (value) => { saveChoice(value, gaId); setSettingsOpen(false); };
  const showBanner = choice === 'ask' || settingsOpen;

  return (
    <>
      {choice === 'yes' && (
        <>
          <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)},{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
        </>
      )}
      {showBanner && (
        <section aria-labelledby="analytics-choice-title" className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-2xl flex-col gap-4 rounded-md border border-outline bg-card p-5 shadow-lg sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <h2 id="analytics-choice-title" className="text-label text-ink">Analytics choice</h2>
            <p className="text-body-sm">May we use Google Analytics cookies to see which pages are useful? The site works the same either way. <a href="/privacy" className="link">Privacy Policy</a></p>
            {choice !== 'ask' && <p className="text-body-sm">Current choice: {choice === 'yes' ? 'analytics allowed' : 'analytics declined'}.</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button type="button" onClick={() => choose('no')} className="min-h-11 rounded-base border border-primary px-4 text-label text-primary hover:bg-tinted">{choice === 'yes' ? 'Withdraw' : 'No thanks'}</button>
            <button type="button" onClick={() => choose('yes')} className="min-h-11 rounded-base border border-primary px-4 text-label text-primary hover:bg-tinted">Allow</button>
          </div>
        </section>
      )}
    </>
  );
}

export function AnalyticsSettings({ gaId }) {
  if (!gaId) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className="hover:text-white hover:underline">
      Analytics settings
    </button>
  );
}
