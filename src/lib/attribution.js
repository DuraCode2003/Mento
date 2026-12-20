// Works out where an enquiry came from. Returns null when there is nothing to go on,
// so the dashboard shows "Not recorded" instead of a guess.
export const SOURCES = ['google_organic', 'google_paid', 'instagram', 'facebook', 'tiktok', 'whatsapp', 'direct', 'referral', 'other'];

export const SOURCE_LABELS = {
  google_organic: 'Google organic',
  google_paid: 'Google paid',
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  whatsapp: 'WhatsApp',
  direct: 'Direct',
  referral: 'Referral',
  other: 'Other',
};

const PLATFORMS = [
  ['instagram', /(^|\.)instagram\.com$/, /^(instagram|ig)$/],
  ['facebook', /(^|\.)(facebook\.com|fb\.com|fb\.me)$/, /^(facebook|fb|meta)$/],
  ['tiktok', /(^|\.)tiktok\.com$/, /^tiktok$/],
  ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/, /^(whatsapp|wa)$/],
];
const PAID = /^(cpc|ppc|paid|paidsearch|paid[-_ ]search|sem)$/;
const GOOGLE_HOST = /(^|\.)google\.[a-z.]{2,6}$/;

const text = (v, max) => {
  if (typeof v !== 'string') return null;
  const s = v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
  return s || null;
};

const hostOf = (url) => {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) ? u.hostname.toLowerCase() : null;
  } catch {
    return null;
  }
};

/** @param {string} raw JSON captured in the browser on the first page view. @param {string} ownHost */
export function readAttribution(raw, ownHost) {
  const empty = { source: null, source_detail: null, utm_source: null, utm_medium: null, utm_campaign: null, landing_page: null };
  let d;
  try {
    d = JSON.parse(raw);
  } catch {
    return empty;
  }
  if (!d || typeof d !== 'object') return empty;

  const landing = text(d.landing, 300);
  const out = {
    ...empty,
    utm_source: text(d.utm_source, 150),
    utm_medium: text(d.utm_medium, 150),
    utm_campaign: text(d.utm_campaign, 150),
    landing_page: landing && landing.startsWith('/') ? landing.split(/[?#]/)[0] : null,
  };
  const utm = out.utm_source?.toLowerCase();
  const medium = out.utm_medium?.toLowerCase() || '';
  let host = hostOf(d.referrer);
  if (host && host === ownHost?.split(':')[0].toLowerCase()) host = null;
  out.source_detail = host;

  if (utm) {
    const platform = PLATFORMS.find(([, , re]) => re.test(utm));
    if (platform) out.source = platform[0];
    else if (utm === 'google') out.source = PAID.test(medium) || d.gclid === true ? 'google_paid' : medium === 'organic' ? 'google_organic' : 'other';
    else out.source = 'other';
  } else if (d.gclid === true) out.source = 'google_paid';
  else if (host) {
    out.source = PLATFORMS.find(([, re]) => re.test(host))?.[0] || (GOOGLE_HOST.test(host) ? 'google_organic' : 'referral');
  } else if (out.landing_page) out.source = 'direct';
  return out;
}
