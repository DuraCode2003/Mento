/** True when a browser request is same-origin, or a direct navigation such as a bookmark. */
export function isSameOriginRequest(request) {
  const url = new URL(request.url);
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite === 'cross-site') return false;

  const origin = request.headers.get('origin');
  if (origin) {
    try { return new URL(origin).host === url.host; } catch { return false; }
  }

  const referer = request.headers.get('referer');
  if (referer) {
    try { return new URL(referer).host === url.host; } catch { return false; }
  }

  return fetchSite === 'same-origin' || fetchSite === 'none' || fetchSite == null;
}
