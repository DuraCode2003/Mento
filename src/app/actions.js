'use server';

import { headers } from 'next/headers';
import { after } from 'next/server';
import { contact, site } from '@/config/site';
import { sendEnquiryAlert } from '@/lib/alerts';
import { SOURCE_LABELS, readAttribution } from '@/lib/attribution';
import { validateEnquiry } from '@/lib/enquiry-validation';
import { requestBucket } from '@/lib/request-bucket';
import { serviceClient } from '@/lib/supabase/server';

function extraChannels() {
  const ways = [contact.whatsapp && 'WhatsApp', contact.email && 'email'].filter(Boolean);
  return ways.length ? ` You can also reach us by ${ways.join(' or ')}.` : '';
}

const failed = () => `Sorry, your enquiry was not sent. Please try again in a moment.${extraChannels()}`;

export async function submitEnquiry(_previous, formData) {
  const { values, errors, ok } = validateEnquiry({
    name: formData.get('name'),
    email: formData.get('email'),
    whatsapp: formData.get('whatsapp'),
    message: formData.get('message'),
    privacy: formData.get('privacy') === 'on',
  });
  if (!ok) return { status: 'invalid', errors, values, message: 'Please check the highlighted fields.' };

  // Hidden trap field. Ignore blank or whitespace so autofill of an empty box cannot block a genuine enquiry.
  if (String(formData.get('mento_hp') || '').trim()) return { status: 'error', values, message: failed() };

  try {
    const supabase = serviceClient();
    if (!supabase) {
      console.error('Enquiry not saved: Supabase is not configured');
      return { status: 'error', values, message: failed() };
    }
    const host = (await headers()).get('host');
    const attribution = readAttribution(String(formData.get('attribution') || '').slice(0, 3000), host);
    const { data, error } = await supabase.rpc('submit_enquiry', {
      p_lead: { full_name: values.name, email: values.email, whatsapp: values.whatsapp || null, message: values.message, ...attribution },
      p_bucket: await requestBucket('enquiry'),
    });
    if (error) {
      console.error('Enquiry not saved:', error.code);
      return { status: 'error', values, message: failed() };
    }
    if (data === 'rate_limited')
      return { status: 'error', values, message: `We have received several enquiries from your connection. Please wait an hour and try again.${extraChannels()}` };
    // Runs after the visitor has their reply, so a slow or failed email cannot affect them.
    if (data === 'created') after(() => sendEnquiryAlert({ siteUrl: site.url, source: SOURCE_LABELS[attribution.source] || 'Not recorded' }));
    return { status: 'success', isNew: data === 'created' };
  } catch (e) {
    console.error('Enquiry not saved:', e?.name);
    return { status: 'error', values, message: failed() };
  }
}
