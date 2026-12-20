const LOCAL = new Set(['localhost', '127.0.0.1', '::1']);

export function hostnameOf(url) {
  try { return new URL(url).hostname.toLowerCase(); } catch { return ''; }
}

export function isLocalHostName(host) {
  return LOCAL.has(host) || host.endsWith('.localhost');
}

/** Public indexing and production sitemaps need a real https origin, never localhost. */
export function isPublicSiteUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname && !isLocalHostName(parsed.hostname);
  } catch {
    return false;
  }
}

export function indexingAllowed({ allowIndexing, siteUrl }) {
  return allowIndexing === 'true' && isPublicSiteUrl(siteUrl);
}

/** In production, refuse to emit localhost sitemap URLs. Local development may still list them. */
export function sitemapBaseUrl({ nodeEnv, siteUrl }) {
  if (nodeEnv === 'production' && !isPublicSiteUrl(siteUrl)) return null;
  return siteUrl;
}
