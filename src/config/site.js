function readEnv(name) {
  const value = import.meta.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

export const SITE = {
  siteUrl: readEnv('VITE_SITE_URL').replace(/\/+$/, ''),
  leadEndpoint: readEnv('VITE_LEAD_ENDPOINT'),
  gtmId: readEnv('VITE_GTM_ID'),
  metaPixelId: readEnv('VITE_META_PIXEL_ID'),
  source: 'mortgage-mastermind',
  // Set provider to "youtube" or "vimeo" and paste the video id to replace the
  // portal image with a welcome video. A Vimeo privacy hash goes in `hash`.
  welcomeVideo: {
    provider: '',
    id: '',
    hash: '',
    title: 'Mortgage Accelerator Mastermind welcome video',
  },
};
