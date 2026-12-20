// Tells staff by email that an enquiry has arrived, using Resend (resend.com).
// The email has no student details: staff sign in to read the enquiry.
const settings = () => ({
  key: process.env.RESEND_API_KEY?.trim(),
  from: process.env.ALERT_EMAIL_FROM?.trim(),
  to: (process.env.ALERT_EMAIL_TO || '').split(',').map((s) => s.trim()).filter(Boolean),
});

export function alertsConfigured() {
  const { key, from, to } = settings();
  return Boolean(key && from && to.length);
}

/** Never throws, because the enquiry is already saved. Returns true when Resend accepted the email. */
export async function sendEnquiryAlert({ siteUrl, source }) {
  if (!alertsConfigured()) return false;
  const { key, from, to } = settings();
  const request = {
    method: 'POST',
    // The same key on both attempts stops a retry from sending a second email.
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
    body: JSON.stringify({
      from,
      to,
      subject: 'New enquiry on the Mento website',
      text: `A new enquiry has arrived.\n\nSource: ${source}\n\nSign in to read it and reply:\n${siteUrl}/admin/leads?status=NEW\n\nStudent details are not included in this email, to protect their privacy.`,
    }),
  };
  let reason;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch('https://api.resend.com/emails', { ...request, signal: AbortSignal.timeout(8000) });
      if (res.ok) return true;
      reason = res.status;
      if (res.status < 500 && res.status !== 429) break; // a wrong key or address will not fix itself
    } catch (e) {
      reason = e?.name;
    }
    if (attempt === 0) await new Promise((r) => setTimeout(r, 1000));
  }
  console.error('Enquiry saved, but its email alert was not sent:', reason);
  return false;
}
