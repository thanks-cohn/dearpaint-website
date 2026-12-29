# DearPaint website and Chrome Web Store handoff

Date: 2026-12-29. Scope: `thanks-cohn/dearpaint-website` only. Baseline website main: `8503e7d46a85aa115a839b8cb4ddab56e1610c2d`. Read-only references: the live ReDown landing and its website's index, legal, support and redirect structure; qualified extension `thanks-cohn/paintx`, production-readiness at `00f8f8e164073146439ec7e885d79ce67d18f39c` (branch head confirmed). Source reviewed: STORE.md, REPORT.md, NOTIFICATIONS.md, manifest, live manifest build override, launch.js, licensing client/UI/profile/contract and Supabase schema, service, handler and mail implementation. The checked-in manifest is the sandbox template; the live build produces MV3 version 0.3.0 with the exact production Supabase host permission. No broad access, content scripts or tabs permission.

## Change inventory

| File | Change |
| --- | --- |
| worker.js | Replace inherited portfolio worker with only DearPaint; retain headline, palette, system typography, hero, three feature cards and commercial release notice. Add welcome instructions, neutral Checkout-return instructions, privacy, terms, support, accessible footer and header navigation, responsive policy styles, safe 404/405 and HTTPS/canonical redirects. Remove unused portfolio data, cross-project navigation, sculpture/kinetic runtime and remote images; no purchase links or prices. Content security policy denies scripts, external assets, forms and framing; referrer and transport headers set. |
| assets/*.webp | Self-host the four existing illustrations, converted to WebP at quality 91 and bounded at 1000 px (preserves aspect ratios; no design changes). Source originals: dearpaint-paint main/dearpaint.png.png and dearpaint-step2.png; paintx pinned commit assets/mascots/generic-1.png and generic-8.png. |
| wrangler.toml | Preserve existing name, compatibility date and domain; add Data rule for WebP modules. |
| README.md, package.json | Update deployment/verification instructions and Node test scripts. |
| tests/* | Exercise exact Worker routes, asset bytes, headers, disclosures, no pricing or unrelated branding, query-neutral returns, redirects and responsive browser checks. |
| docs/website-verification.md | Record source evidence, changes, verification and outstanding owner/store requirements. |

## Source-aligned disclosures

- Free editor is local. User-selected image contents, layers, text and exports do not enter licensing. Website visit opens once at first install (not restart/update); no account, external login or idle free licensing request. Local IndexedDB preferences, installation keys, pending state and recovery material remain browser-profile-specific.
- Optional signed requests go to the production licensing service; quote/buy, claim/status/pending/refresh can transmit public key, signature, request ID/time, recovery code, offer and license identifiers. Private key non-exportable. Stripe-hosted Checkout; never card input in the editor/site. Supabase stores references, installation slots, entitlement and recovery hashes, encrypted mail jobs; Resend receives the purchaser email and recovery message. Cloudflare hosts the public pages.
- Up to three installations; 24 h refresh, 72 h signed offline verification. One-time purchase with no subscription; no price published. Payment return does not prove paid status. Full refund/dispute can change eligibility. Sales remain closed; no real checkout or payment was initiated.
- Mail jobs expire for delivery after 30 days. Importantly, service.mjs deletes expired mail/nonces only in sandbox, not production; no false production deletion promise. Entitlement/transaction records, logs, backups and provider retention need owner confirmation.
- Owner supplied support/privacy contact developer@tinker.services, DBA Tinker and Company, Texas, United States, and purchases non-refundable except where required by applicable law. No unverified tax, address or retention commitment.

## Verification

Local Node route suite: 11/11 passed. Checks all four HTML routes and HEAD, canonical metadata, responsive viewport declaration, footer links, same-origin image exact bytes, redirects, security headers, no script/remote artwork/no other project branding/no price, relevant privacy and licensing text, neutral root with fabricated return queries, unknown and retired paths, POST rejected. Browser test script covers four viewport widths. Initial local browser attempt could not run: system Chromium executable is missing in this environment. Live browser/HTTPS/deployment readback to be recorded after deployment.

## Store submission checklist

- [x] Official landing/welcome, privacy, terms, support routes implemented and footer linked; contact supplied by owner.
- [x] Privacy policy describes local versus transmitted data, all known service providers, data categories, purposes, retention limits, rights/contact and safeguards.
- [x] Website is independent, does not disclose a price or send users to purchases, preserves commercial release notice.
- [ ] Owner to confirm monitored inbox, formal operator/legal details if required by the store or applicable law, production retention/deletion practices across service logs/backups and records, and applicable tax/checkout disclosures before commercial release. Confirm Limited Use certification in dashboard and any applicable privacy obligations. Owner supplied DBA/jurisdiction and non-refundable-except-as-required-by-law policy; disclosed.
- [ ] Verify live HTTPS, asset responses, layout and deployment; record result below.
- [ ] In developer dashboard use https://dearpaint.online/privacy and https://dearpaint.online/support, concise single purpose (local image editing), disclose first-install automatic tab, premium optional and Stripe external Checkout. Explain the exact production host permission for optional licensing; review personal identifiers, financial/payment history and authentication data categories in Privacy practices. Do not mark editor images as transmitted if code does not transmit them; answer all dashboard questions accurately.
- [ ] Upload only the owner-approved qualified production ZIP, not sandbox or rollback; cross-check SHA-256 038e3f06158940957db093e163709a8afbbad33c12a21c354f7f85a1f473e908 against actual file; retain MIT, font, dependency notices and rights review. Notification replacement and prior external distribution considerations documented by extension team.
- [ ] Accurate listing/screenshots and reviewer instructions (free local editing, explain closed checkout and provide a separately approved secure premium review plan). No live test payments, public/private sales enablement or publication without separate owner approval. Production paid activation, real Stripe settlement, paid second-profile recovery, inbox delivery and native Windows testing remain unverified per qualification report.
- [ ] Owner review of policy, support and seller disclosures; do not represent this engineering handoff as Google approval.

See [store submission draft and private reviewer instructions](store-submission.md) for consistent listing copy, dashboard declarations and an explicit no-purchase reviewer-access dependency.

Official policy reference: https://developer.chrome.com/docs/webstore/program-policies/ ; developer dashboard data-use guidance: https://developer.chrome.com/docs/webstore/program-policies/user-data-faq ; Limited Use: https://developer.chrome.com/docs/webstore/program-policies/limited-use .
