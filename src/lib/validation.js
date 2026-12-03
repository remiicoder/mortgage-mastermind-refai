import { LANDING } from '../content/landing.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const copy = LANDING.form.validation;

export function validateFirstName(value) {
  const name = String(value ?? '').trim();
  if (!name) return copy.nameRequired;
  if (name.length < 2) return copy.nameShort;
  return '';
}

export function validateEmail(value) {
  const email = String(value ?? '').trim();
  if (!email) return copy.emailRequired;
  if (!EMAIL_PATTERN.test(email)) return copy.emailInvalid;
  return '';
}

/** Australian mobiles only. Empty is valid because the field is optional. */
export function normalizeMobile(value) {
  let digits = String(value ?? '').replace(/[\s().-]/g, '');
  if (digits.startsWith('+61')) digits = digits.slice(3);
  else if (digits.startsWith('61') && digits.length >= 11) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return /^4\d{8}$/.test(digits) ? `+61${digits}` : '';
}

export function validateMobile(value) {
  if (!String(value ?? '').trim()) return '';
  return normalizeMobile(value) ? '' : copy.mobileInvalid;
}
