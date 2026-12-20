import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readAttribution } from '../../src/lib/attribution.js';
import { trustedClientIp, validIp } from '../../src/lib/client-ip.js';
import { toCsv } from '../../src/lib/csv.js';
import { validateEnquiry } from '../../src/lib/enquiry-validation.js';
import { isSameOriginRequest } from '../../src/lib/same-origin.js';
import { indexingAllowed, isPublicSiteUrl, sitemapBaseUrl } from '../../src/lib/site-url.js';

const src = (o) => readAttribution(JSON.stringify(o), 'mento.example:443').source;

test('attribution follows the evidence', () => {
  const landing = '/';
  assert.equal(src({ landing }), 'direct');
  assert.equal(src({ landing, referrer: 'https://www.google.com.au/' }), 'google_organic');
  assert.equal(src({ landing, gclid: true, referrer: 'https://www.google.com/' }), 'google_paid');
  assert.equal(src({ landing, utm_source: 'google', utm_medium: 'cpc' }), 'google_paid');
  assert.equal(src({ landing, utm_source: 'IG', utm_medium: 'paid_social' }), 'instagram');
  assert.equal(src({ landing, referrer: 'https://l.facebook.com/x' }), 'facebook');
  assert.equal(src({ landing, referrer: 'https://www.tiktok.com/' }), 'tiktok');
  assert.equal(src({ landing, referrer: 'https://blog.example.org/a' }), 'referral');
  assert.equal(src({ landing, utm_source: 'newsletter' }), 'other');
  assert.equal(src({ landing, referrer: 'https://notinstagram.com/' }), 'referral');
  assert.equal(src({ landing, referrer: 'https://mento.example/pricing' }), 'direct');
});

test('attribution is null when nothing was captured or the value is invalid', () => {
  for (const raw of ['', 'nope', 'null', '[]', '{}', '{"landing":5}']) assert.equal(readAttribution(raw, 'x').source, null);
  assert.equal(readAttribution('{"landing":"https://evil.example"}', 'x').landing_page, null);
  assert.equal(readAttribution('{"landing":"/a?email=x"}', 'x').landing_page, '/a');
});

test('enquiry validation', () => {
  const good = { name: ' Nimal  Perera ', email: 'Nimal@Example.com', whatsapp: '+61 400 000 000', message: 'I need help with statistics.', privacy: true };
  const r = validateEnquiry(good);
  assert.ok(r.ok);
  assert.equal(r.values.name, 'Nimal Perera');
  assert.equal(r.values.email, 'nimal@example.com');
  assert.ok(validateEnquiry({ ...good, whatsapp: '', name: 'නිමල් පෙරේරා' }).ok);
  for (const [k, v] of [['name', 'a'], ['email', 'a@b'], ['email', 'a b@c.com'], ['whatsapp', 'call me'], ['message', 'hi'], ['message', 'x'.repeat(2001)], ['privacy', false], ['email', null]])
    assert.ok(validateEnquiry({ ...good, [k]: v }).errors[k], `${k}: ${v}`);
});

test('csv quotes values and disarms spreadsheet formulas', () => {
  assert.equal(toCsv(['a', 'b'], [['x,"y"', '=1+1'], [null, 'line\nbreak'], ['+61 400 000 000', '-2']]),
    '\uFEFFa,b\r\n"x,""y""",\'=1+1\r\n,"line\nbreak"\r\n\'+61 400 000 000,\'-2\r\n');
});

test('client IP uses only trusted hosting headers in production', () => {
  const headers = (map) => (name) => map[name] || null;
  assert.equal(validIp('203.0.113.10'), '203.0.113.10');
  assert.equal(validIp('999.0.0.1'), null);
  assert.equal(trustedClientIp(headers({ 'x-forwarded-for': '198.51.100.9' }), { NODE_ENV: 'production' }), null);
  assert.equal(trustedClientIp(headers({ 'x-vercel-forwarded-for': '203.0.113.8, 10.0.0.1', 'x-forwarded-for': '198.51.100.9' }), { NODE_ENV: 'production', VERCEL: '1' }), '203.0.113.8');
  assert.equal(trustedClientIp(headers({ 'cf-connecting-ip': '203.0.113.7', 'x-forwarded-for': '198.51.100.9' }), { NODE_ENV: 'production', TRUST_PROXY: 'true' }), '203.0.113.7');
  assert.equal(trustedClientIp(headers({}), { NODE_ENV: 'development' }), '127.0.0.1');
});

test('CSV export rejects cross-site browser requests', () => {
  const req = (headers) => new Request('https://mento.example/admin/leads/export', { headers });
  assert.equal(isSameOriginRequest(req({ 'sec-fetch-site': 'same-origin', referer: 'https://mento.example/admin/leads' })), true);
  assert.equal(isSameOriginRequest(req({ 'sec-fetch-site': 'cross-site', referer: 'https://evil.example/' })), false);
  assert.equal(isSameOriginRequest(req({ origin: 'https://evil.example' })), false);
  assert.equal(isSameOriginRequest(req({ 'sec-fetch-site': 'none' })), true);
});

test('indexing and sitemaps refuse localhost in production', () => {
  assert.equal(isPublicSiteUrl('https://mento.example'), true);
  assert.equal(isPublicSiteUrl('http://localhost:3001'), false);
  assert.equal(indexingAllowed({ allowIndexing: 'true', siteUrl: 'http://localhost:3001' }), false);
  assert.equal(indexingAllowed({ allowIndexing: 'false', siteUrl: 'https://mento.example' }), false);
  assert.equal(indexingAllowed({ allowIndexing: 'true', siteUrl: 'https://mento.example' }), true);
  assert.equal(sitemapBaseUrl({ nodeEnv: 'production', siteUrl: 'http://localhost:3001' }), null);
  assert.equal(sitemapBaseUrl({ nodeEnv: 'development', siteUrl: 'http://localhost:3001' }), 'http://localhost:3001');
  assert.equal(sitemapBaseUrl({ nodeEnv: 'production', siteUrl: 'https://mento.example' }), 'https://mento.example');
});
