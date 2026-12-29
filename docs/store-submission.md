> Historical pre-release record. The current $2.99 USD one-time purchase disclosures are in worker.js. Use the chrome-store-release branch of thanks-cohn/paintx for current submission materials.

# DearPaint Chrome Web Store submission draft
Source: production-readiness at 00f8f8e164073146439ec7e885d79ce67d18f39c; site owner directions 2026-12-29. This is a preparation document, not a dashboard submission. Store copy must be checked against the final uploaded archive. Do not make a price public or enable checkout.

## Listing

**Name:** DearPaint

**Single purpose:** Local image editing in independent browser tabs, with optional verified licensing for additional editing tools.

**Short description (same as manifest):** Draw, edit layered images and export PNG, JPEG or WebP locally in independent tabs.

**Long description:**
DearPaint is a local image editor for Chrome. Draw and edit images, work with layers, resize, rotate, flip and rearrange elements, then export PNG, JPEG or WebP. Choose Screen Glow or Floppy Days and open independent editor tabs for your projects.

Free editing runs locally on your device without a cloud account. DearPaint opens its official welcome page once on first installation. Image contents, layers, text and exports are processed locally, not uploaded to the licensing server.

DearPaint+ is an optional one-time paid upgrade for additional editing tools. Commercial release is coming soon; checkout is currently closed. When purchasing becomes available, optional licensing uses the DearPaint licensing service and Stripe-hosted Checkout. A verified license supports up to three installations and can be restored using a private recovery code. Internet access is required for optional license verification and refresh.

Privacy: https://dearpaint.online/privacy
Terms: https://dearpaint.online/terms
Support: https://dearpaint.online/support
Contact: developer@tinker.services

## Privacy practices and permission justification (owner to enter/review)

- Website: https://dearpaint.online/
- Privacy policy: https://dearpaint.online/privacy
- Support: https://dearpaint.online/support
- Production MV3 has one host permission: exact Supabase production licensing origin. Needed solely to send signed optional licensing quote/buy/claim/refresh requests and receive signed responses; no broad host access, content scripts, browsing activity or tabs permission. Free idle editing requires no licensing request.
- Personal identifiers: purchase email (Stripe and Resend); installation public key/fingerprint and license/activation identifiers as applicable. Distinguish local data and server-side IDs.
- Financial and payment history: optional payment/order/transaction references and refund/dispute state; Stripe handles payment and card entry on its hosted site. No card numbers collected in editor or website.
- Authentication information: installation public key, signature, recovery code (secret), signed license/entitlement information. Non-exportable private key stays local. No account password.
- User file/image content, layers, text and projects: locally accessed/processed as necessary for the editor; not sent to licensing endpoint. Review the dashboard's exact definition of data handling and any local-only classification rather than conflating it with transmission.
- No ads, remote executable code, third-party analytics script, broader browsing access or website-side purchase flow.
- Confirm actual provider logs, backups, production retention/deletion and privacy rights handling; review and certify Chrome Web Store User Data Policy including Limited Use in dashboard only when accurate.
- Follow the correct paid-feature/distribution declaration for a free item with an optional paid upgrade, despite checkout being currently closed.

## Private Test instructions tab (draft)

1. Install the exact submitted production MV3 package in a fresh Chrome profile. On first install a single tab opens https://dearpaint.online/. Pin DearPaint; click its toolbar icon to open a local editor. Restart/update should not reopen the welcome page.
2. Test a sample image: draw, add a layer, resize/rotate, undo, save/reopen a project, export PNG/JPEG/WebP, and try both skins. Free editing works offline. Check privacy, terms and help from the welcome page footer.
3. Commercial checkout is closed. Do not pay or enter payment details. Selecting the paid upgrade should show a closed/unavailable status; it must not grant premium functionality or open a payment tab.
4. Premium access requires a verified installation-bound entitlement. Once a legitimate reviewer-only recovery code is authorized, provide it solely through the private dashboard Test instructions field, never in the public listing, website, repository or support ticket. In a fresh review profile, click Restore purchase, enter that code privately, select Restore, then open a new editor tab after successful activation. Test licensed editing, Check license and offline use; no payment is required from the reviewer. Use only a dedicated review entitlement with sufficient unused slots and no association with an actual customer's information. Retire it after the review through an approved procedure.

**Current blocker:** the qualified production logic requires verified payment-backed eligibility, the production product/admission are closed and no live orders were present at qualification. No legitimate no-purchase review entitlement or code currently exists. Do not create an entitlement by bypassing validation, alter the extension, open sales, expose production keys or substitute sandbox trust in the submitted ZIP. The owner must separately authorize and qualify a legitimate review-only entitlement/access mechanism compatible with the exact production build (or obtain guidance from Chrome reviewers if unavailable). The documented sandbox and isolated signed fixtures demonstrate premium behavior for engineering evidence only; they are not credentials for the production ZIP and must not be represented as such. The official Test instructions tab can be used for private credentials; actual code provision is pending this decision.

## Official references

- https://developer.chrome.com/docs/webstore/program-policies/policies
- https://developer.chrome.com/docs/webstore/program-policies/user-data-faq
- https://developer.chrome.com/docs/webstore/program-policies/limited-use
- https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions
- https://developer.chrome.com/docs/webstore/publish

Reviewed on 2026-12-29. Google requires truthful data disclosures and accurate listing and dashboard declarations, least privilege, functioning features, and accessible privacy policy. Reviewer instructions may be provided privately for paid/restricted features. This draft is not certification or approval.
