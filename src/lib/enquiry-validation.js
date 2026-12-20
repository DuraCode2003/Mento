// Used by the form in the browser and again on the server.
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
const str = (v) => (typeof v === 'string' ? v.replace(CONTROL, '').trim() : '');

export const LIMITS = { name: 100, email: 254, whatsapp: 25, message: 2000 };

export function validateEnquiry(input) {
  const values = {
    name: str(input.name).replace(/\s+/g, ' '),
    email: str(input.email).toLowerCase(),
    whatsapp: str(input.whatsapp),
    message: str(input.message),
  };
  const errors = {};
  if (values.name.length < 2) errors.name = 'Please enter your full name.';
  else if (values.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/.test(values.email) || values.email.length > LIMITS.email)
    errors.email = 'Please enter a valid email address, such as name@example.com.';

  const digits = values.whatsapp.replace(/\D/g, '');
  if (values.whatsapp && (!/^\+?[\d\s().-]+$/.test(values.whatsapp) || digits.length < 8 || digits.length > 15))
    errors.whatsapp = 'Please enter a valid number with its country code, or leave this blank.';

  if (values.message.length < 10) errors.message = 'Please tell us a little about what you would like to learn (at least 10 characters).';
  else if (values.message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;

  if (!input.privacy) errors.privacy = 'Please confirm that you have read the privacy notice.';
  return { values, errors, ok: Object.keys(errors).length === 0 };
}
