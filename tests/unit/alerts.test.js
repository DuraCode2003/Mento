import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { alertsConfigured, sendEnquiryAlert } from '../../src/lib/alerts.js';

const original = { fetch: globalThis.fetch, error: console.error };
let calls, logs;
const reply = (...results) => { globalThis.fetch = async (url, options) => { calls.push({ url, ...options }); const r = results.shift(); if (r instanceof Error) throw r; return new Response('{}', { status: r }); }; };
const send = () => sendEnquiryAlert({ siteUrl: 'https://mento.test', source: 'Instagram' });

beforeEach(() => {
  calls = []; logs = [];
  console.error = (...a) => logs.push(a.join(' '));
  Object.assign(process.env, { RESEND_API_KEY: 'test-key', ALERT_EMAIL_FROM: 'Mento <alerts@mento.test>', ALERT_EMAIL_TO: 'a@mento.test, b@mento.test' });
});
afterEach(() => { globalThis.fetch = original.fetch; console.error = original.error; });

test('sends one email to every staff address', async () => {
  reply(200);
  assert.equal(await send(), true);
  assert.equal(calls.length, 1);
  const body = JSON.parse(calls[0].body);
  assert.deepEqual(body.to, ['a@mento.test', 'b@mento.test']);
  assert.match(body.text, /Instagram[\s\S]*https:\/\/mento\.test\/admin\/leads\?status=NEW/);
});

test('does nothing when a setting is missing', async () => {
  delete process.env.ALERT_EMAIL_TO;
  reply(200);
  assert.equal(alertsConfigured(), false);
  assert.equal(await send(), false);
  assert.equal(calls.length, 0);
});

test('tries again once after a temporary failure, with the same key', async () => {
  reply(new TypeError('network'), 200);
  assert.equal(await send(), true);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].headers['Idempotency-Key'], calls[1].headers['Idempotency-Key']);
});

test('gives up without throwing, and does not log the key', async () => {
  reply(503, 503);
  assert.equal(await send(), false);
  assert.equal(calls.length, 2);
  calls = []; reply(401);
  assert.equal(await send(), false);
  assert.equal(calls.length, 1);
  assert.match(logs.join(), /503[\s\S]*401/);
  assert.doesNotMatch(logs.join(), /test-key/);
});
