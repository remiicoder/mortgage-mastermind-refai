import { SITE } from '../config/site.js';
import { LANDING } from '../content/landing.js';
import { readUtms } from './utms.js';

export function buildLeadPayload({ firstName, email, mobile }) {
  const payload = {
    firstName,
    email,
    source: SITE.source,
    ...readUtms(),
  };
  if (mobile) payload.mobile = mobile;
  return payload;
}

export async function submitLead(payload) {
  if (!SITE.leadEndpoint) return { ok: true, skipped: true };

  try {
    const response = await fetch(SITE.leadEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) return { ok: false, error: LANDING.form.error };
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: LANDING.form.error };
  }
}
