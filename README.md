# Mortgage Accelerator Mastermind

Lead-capture page for the free Mortgage Accelerator Mastermind. It uses the same stack and visual language as [ebook-funnel-refai](https://github.com/remiicoder/ebook-funnel-refai): React 19, React Router 7, Vite, and plain CSS (global tokens plus one CSS module per component). No UI library. Host it on Vercel, the same way as the ebook funnel.

Node 20.19+ or 22+ is required (Vite 7). This repo includes `.nvmrc` set to 22.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the URL Vite prints (usually http://127.0.0.1:5173).

```bash
npm test
npm run build
npm run preview
```

## Environment variables

Vite reads these at build time. Set them in `.env.local` for local work and in the Vercel project before you publish. Leave a value empty to skip that integration.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Production origin, no trailing slash. Used for Open Graph and Twitter image URLs. |
| `VITE_LEAD_ENDPOINT` | Webhook that receives the opt-in as JSON. Empty skips the request and still redirects to `/thank-you`, matching the ebook funnel. |
| `VITE_GTM_ID` | Optional Google Tag Manager container, for example `GTM-ABC1234`. |
| `VITE_META_PIXEL_ID` | Optional Meta Pixel ID. When set, a `Lead` event fires after a successful opt-in. |

The posted JSON is `firstName`, `email`, `mobile` (E.164, only when provided), `source` (`mortgage-mastermind`) and any `utm_*` parameters from the landing URL. The webhook must allow this site's origin. A filled honeypot field is treated as spam: nothing is sent and no lead event fires.

Tracking follows the ebook funnel. Events are pushed to `window.dataLayer`:

| Event | When |
| --- | --- |
| `lead_submitted` | The endpoint accepted the form, or no endpoint is configured |
| `Lead` | Same moment, so GTM or the Meta pixel can record a lead |

## Edit copy and colours

| What | Where |
| --- | --- |
| Page copy, form labels, FAQ, footer | `src/content/landing.js` |
| Testimonials | `src/content/testimonials.js` |
| Colours, type, spacing, radius, shadow | `src/theme.css` |
| Lead endpoint and tracking IDs | `.env.local` / Vercel env |
| Welcome video | `welcomeVideo` in `src/config/site.js` |

Set `welcomeVideo.provider` to `youtube` or `vimeo` and paste the id (and a Vimeo privacy `hash` if the video has one). Until then, the hero shows the portal dashboard image (`public/portal-dashboard.webp`, with a 640px `-sm` version for phones). The iframe loads only after play.

The testimonials section hides itself while every quote, name or suburb still contains a `[placeholder]`, or the list is empty. Replace the three entries with real member words. Do not leave invented quotes in that file.

## Deployment

Connect this repo to Vercel and use the Vite preset. Build command `npm run build`, output `dist`. `vercel.json` rewrites every path to `index.html`, so `/thank-you`, `/privacy` and `/terms` survive a refresh. Add the env variables in the Vercel project, then redeploy. They are baked in at build time.

## Placeholders to fill in

- `[Name]` — host first name, in the host section
- `[Business Name]` — host bio, footer disclaimer and copyright
- `[X]` — years of experience
- Team photos — the seven headshots in the "Who's Behind the Mastermind?" slider are AI-generated placeholders, not real people. Replace `public/team/headshot-1.webp` to `headshot-7.webp` (square, at least 264px) and their `alt` text under `host.photos` in `src/content/landing.js`
- `MFAA` and `FBAA` — credential badges in `src/content/landing.js`
- `[Testimonial quote]`, `[First name]`, `[Suburb]` — three rows in `src/content/testimonials.js`
- `[DATE]` — next live broker Q&A, on `/thank-you`
- `[Year]` — copyright line
- `[Australian Credit Licence / Credit Representative number]` — footer
- `public/og-image.png` — social share image
- `VITE_SITE_URL`, `VITE_LEAD_ENDPOINT`, and the optional tracking IDs
- Welcome video id in `src/config/site.js`
- Privacy Policy and Terms body copy

## Design carried over from the ebook funnel

Colours, Nunito, gold pill buttons, cyan badges, card radius and shadow, the launch-panel gradient, and the favicon come from the ebook funnel. The header logo is the Mortgage Reduction Mastermind by Refai wordmark (`public/mastermind-logo.webp`). The hero image is a screenshot of the Mastermind portal dashboard in place of the ebook funnel's app tablet. The opt-in posts JSON to a webhook, keeps UTM parameters, uses a honeypot, and pushes `lead_submitted` to `dataLayer`.

Like the ebook funnel, the opt-in form lives in a pop-up (`src/components/LeadModal.jsx`, a native `<dialog>`). The hero button, every later call-to-action and the sticky "Get Free Access" bar open it. The sticky bar shows on small screens once the hero button has scrolled away. Pop-up copy is under `modal` in `src/content/landing.js`.