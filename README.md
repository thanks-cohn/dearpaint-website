# DearPaint website

Official landing, first-install welcome, privacy, terms and support site for https://dearpaint.online/. Only DearPaint is featured. The Cloudflare Worker serves the four artwork files directly from its binary modules; no third-party image, analytics or payment requests are made by the page.

## Verify and deploy

- Node 24: `npm test` (route, disclosure, security headers, asset equality, return and redirect checks).
- Run `npm run preview` in another terminal. With Playwright and Chromium installed, `node tests/browser.cjs` checks all routes at 320, 390, 768 and 1280 px, loaded images and navigation. Set `CHROMIUM` to an installed executable and `SITE_URL=https://dearpaint.online` for live testing.
- Deploy only this Worker via an authorized Cloudflare account: `npx wrangler deploy`. The existing custom domain and Worker name are preserved. Do not change licensing infrastructure, product availability or extension source.
- See [website release verification and store checklist](docs/website-verification.md).

The site does not initiate checkout or verify a payment; both Checkout returns and the first installation open the same public homepage. The published offer is an optional $2.99 USD one-time purchase through standard Stripe Checkout. Tinker and Company is the merchant of record. Only the extension can start Checkout. Verify the deployed disclosures before enabling public admission.
