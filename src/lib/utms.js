const STORAGE_KEY = 'mastermind.utms';

function storage() {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    return sessionStorage;
  } catch {
    return null;
  }
}

export function readUtms() {
  const store = storage();
  if (!store) return {};
  try {
    const data = JSON.parse(store.getItem(STORAGE_KEY) || 'null');
    if (!data || typeof data !== 'object') return {};
    const utm = {};
    for (const [key, value] of Object.entries(data)) {
      if (key.startsWith('utm_') && typeof value === 'string' && value) utm[key] = value;
    }
    return utm;
  } catch {
    return {};
  }
}

export function captureUtms(search) {
  const store = storage();
  if (!store) return;
  const query = search ?? (typeof window === 'undefined' ? '' : window.location.search);
  const params = new URLSearchParams(query);
  const found = {};
  for (const [key, value] of params.entries()) {
    const normalised = key.toLowerCase();
    if (normalised.startsWith('utm_') && value) found[normalised] = value;
  }
  if (Object.keys(found).length === 0) return;
  store.setItem(STORAGE_KEY, JSON.stringify({ ...readUtms(), ...found }));
}
