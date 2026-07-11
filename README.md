# ADNEN Website

Node.js (Express + EJS) implementation of the ADNEN charity website, built from the
Claude design handoff in `../design_handoff_adnen_website/`.

Six pages — Home, About, Programs, Get Involved, Donate, Contact — sharing a common
Nav and Footer, reproducing the design reference pixel-for-pixel (colors, type, spacing,
copy) using server-rendered EJS and vanilla JS for interactivity (nav hamburger, program
image carousels, contact form). The Donate page links out to Stripe Payment Links.

## Local development

```bash
npm install
cp .env.example .env   # optional — only needed to enable real contact-form email sending
npm run dev            # nodemon, auto-reload
# or
npm start               # plain node
```

Visit http://localhost:3000

## Contact form email

The Contact page posts to `POST /contact`. If `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS`
are set in `.env`, submissions are emailed via Nodemailer to `CONTACT_TO_EMAIL`
(defaults to `info@adnen.org.uk`). Without SMTP configured, submissions are simply
logged to the server console and the form still shows the "Thank you" confirmation —
useful for local development, but **set real SMTP credentials before going live** so
messages actually reach the charity.

## Donate page — Stripe Payment Links

The Donate page has two panels, One-off Donation and Monthly Donation, each with a
row of buttons. Every button is a plain link to a Stripe Payment Link — no Stripe API
keys, webhooks, or checkout code needed on this site at all.

**To go live:**

1. In the [Stripe Dashboard](https://dashboard.stripe.com/payment-links), create one
   Payment Link per button:
   - One-off: £10, £25, £50, £100, plus one more with **"Customer can adjust amount"**
     turned on (set a sensible minimum, e.g. £2) for "Choose Your Own Amount".
   - Monthly: £5/mo, £10/mo, £20/mo — each against a **recurring monthly Price** —
     plus one more recurring Price with a customer-adjustable amount for "Choose
     Your Own Monthly Amount".
2. Copy each generated `https://buy.stripe.com/...` URL into the matching
   `STRIPE_LINK_*` variable in `.env` (see `.env.example` for the full list; the
   mapping is documented in `data/donationLinks.js`).
3. Restart the app. Any button whose env var is still blank renders disabled
   (greyed out, not clickable) instead of linking to nothing, so it's safe to launch
   with only some links configured and fill in the rest later.

Test in Stripe's test mode first (test-mode Payment Link URLs also start with
`buy.stripe.com` but only work with test card numbers), then swap in the live-mode
URLs once you're ready to accept real payments — no code changes required, just
update the env vars.

## Deployment

This is a standard Express app — deploy to any Node host (Render, Railway, Fly.io,
a VPS with PM2 + Nginx, etc.):

1. Set environment variables from `.env.example` on the host (`PORT` is usually
   provided by the platform automatically).
2. `npm install --omit=dev`
3. `npm start` (or run `server.js` under a process manager like PM2).
4. Point your process manager / platform health check at `/` (200 OK on success).
5. Serve over HTTPS (most platforms/reverse proxies handle this automatically).

No database is used — all program/page content is static, defined in `data/programs.js`
and the EJS views. If the charity later wants to edit programs/news without a code
deploy, consider adding a headless CMS or a JSON/Markdown content source.

Remember to set the `STRIPE_LINK_*` env vars on the host too (see the Donate page
section above) — without them every donate button renders disabled.

## Project structure

```
server.js                 Express app + routes + contact form handler
data/programs.js          Program content (Programs page)
data/donationLinks.js      Stripe Payment Link URLs, read from env vars (Donate page)
views/                    EJS templates
  partials/               nav, footer, head, program-gallery (carousel)
  home.ejs, about.ejs, programs.ejs, get-involved.ejs, donate.ejs, contact.ejs
public/
  css/style.css           Design tokens + all page/component styles
  js/                     nav.js, gallery.js, contact.js
  assets/                 logo + program photos (copied from the design handoff)
```
