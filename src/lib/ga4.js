import 'server-only';
import { createSign } from 'node:crypto';

// Reads visit totals from the Google Analytics Data API with a service account.
// Optional: the dashboard says "Not connected" until all three values are set.
const { GA4_PROPERTY_ID: property, GA4_CLIENT_EMAIL: clientEmail } = process.env;
const privateKey = process.env.GA4_PRIVATE_KEY?.replace(/\\n/g, '\n');

async function accessToken() {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: clientEmail, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 600 })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(privateKey, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(8000),
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

/** @returns {Promise<{state: 'off' | 'error'} | {state: 'ok', sessions: number, pages: {path: string, sessions: number}[]}>} */
export async function getVisits(days) {
  if (!property || !clientEmail || !privateKey) return { state: 'off' };
  try {
    const dateRanges = [{ startDate: `${days}daysAgo`, endDate: 'today' }];
    const metrics = [{ name: 'sessions' }];
    const notAdmin = { notExpression: { filter: { fieldName: 'landingPage', stringFilter: { matchType: 'BEGINS_WITH', value: '/admin' } } } };
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:batchRunReports`, {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ requests: [{ dateRanges, metrics }, { dateRanges, metrics, dimensions: [{ name: 'landingPage' }], dimensionFilter: notAdmin, limit: 10 }] }),
    });
    if (!res.ok) throw new Error(`report ${res.status}`);
    const [total, pages] = (await res.json()).reports;
    const n = (row) => Number(row?.metricValues?.[0]?.value || 0);
    return { state: 'ok', sessions: n(total.rows?.[0]), pages: (pages.rows || []).map((r) => ({ path: r.dimensionValues[0].value || '(not set)', sessions: n(r) })) };
  } catch (e) {
    console.error('Google Analytics report failed:', e.message);
    return { state: 'error' };
  }
}
