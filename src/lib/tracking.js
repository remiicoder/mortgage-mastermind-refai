import { SITE } from '../config/site.js';

const GTM_PATTERN = /^GTM-[A-Z0-9]+$/;
const PIXEL_PATTERN = /^\d{5,20}$/;

function loadMetaPixel(id) {
  if (window.fbq) return;
  const fbq = function fbq() {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
  };
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

export function initTracking() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];

  if (GTM_PATTERN.test(SITE.gtmId) && !document.getElementById('gtm-script')) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.id = 'gtm-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${SITE.gtmId}`;
    document.head.appendChild(script);
  }

  if (PIXEL_PATTERN.test(SITE.metaPixelId)) loadMetaPixel(SITE.metaPixelId);
}

export function trackLead() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_submitted' });
  window.dataLayer.push({ event: 'Lead' });
  if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
}
