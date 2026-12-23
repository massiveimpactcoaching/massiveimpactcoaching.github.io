# Production integration and release checklist

## Architecture

- GitHub Pages: preserve all existing site files and domain. Once the prototype is approved, replace the demo adapter with a production client and add a navigation entry only on an approved release. Never store secrets or private payloads in Pages.
- New, separate backend service: use a dedicated Railway service or another verified provider. Do not edit the chatbot's existing Railway service or GitHub repository.
- Persistent database/private object storage: proposed Supabase (or another approved provider). Store event/customer/package/order/asset/generation status separately from public website artifacts. Access by backend only; private buckets and scoped, expiring signed links. No public uploads.
- Stripe: use owner's existing account; test mode first. Confirm event registration product/price and current Stripe setup; create distinct launch and managed offers only with approval. Use server-selected prices, authenticated eligibility and webhook verification; never trust client price/status. Managed checkout must explicitly disclose the minimum $450/three months and a reviewed cancellation/renewal policy. Configure and test an appropriate billing schedule or contractual workflow; do not represent a simple cancel-anytime subscription as enforcing the term.
- Resend: reuse verified sender and separate transactional templates/sending workflow. Email invitations, preview links, lead acknowledgments and approved package links only after validation. Avoid sending marketing campaigns on the client's behalf without an approved lawful list and sending setup.
- OpenAI API: separate billing, server key, usage controls and model configuration. Send a structured brief of only necessary business information, not private access tokens or passwords. Use uploaded image inputs only with permission. Validate generated structured content against a strict schema and render with known components. Treat all customer text as data, not executable instructions. Limit retries and log costs without sensitive payloads.
- Delivery: build static files plus editable assets and instructions in a server job. Store ZIP privately, sign download requests and include a verified preview after human QA. Keep customer ownership and portability.

## Domain model and server-controlled status

Event: id, city, date, event registration Stripe product/price, access policy.
PackageVersion: id, feature flags, exact entitlements, page scope, prices/term, effective date, immutable snapshot.
Customer: id, event_id, verified delivery email, customer owner/admin permissions.
Invitation: random high-entropy token hash, expires_at, used_at, revoked_at, event registration checkout/session ID; unique and verified.
Draft: id, customer_id, package_version_id, current_step, normalized answers, updated_at, version. Enforce server validation, conditional fields and ownership; never expose drafts cross-customer.
Asset: id, customer_id, draft_id, storage key, content type, byte size, upload status, permission confirmation. Validate type/size, strip unsafe metadata, scan; never trust filename or MIME alone.
Order: customer_id, server package snapshot, launch choice, expected Stripe price/amount/currency, checkout id, verified payment/subscription status, minimum term and explicit consent timestamp.
Generation: customer_id, immutable draft snapshot, version, prompt/model version, status, QA notes, artifact storage keys, generated_at, approved_at, approval actor, revision_count.
Delivery: generation id, authorized recipient, signed URL version/expiry, resend id, sent_at, status. Make sending idempotent and retry only confirmed failures.

Server status: draft -> submitted -> queued -> generated -> QA review -> customer review -> revision requested (max one free) -> approved -> delivered. Payment and production status are separate. Reviewers cannot mark a paid order without Stripe verification. Generation does not automatically publish. Publishing an approved site is a separate explicit step.

## Suggested API contract (not implemented)

- POST /webhooks/stripe/registration — verify raw-body signature, check configured eligible paid event product, persist event registration idempotently, issue invitation.
- POST /session/exchange — exchange one-time invitation for expiring secure session; store only hashed opaque token, redact from logs; avoid token in URL after exchange. Restrict CORS to exact allowed origin, CSRF protection where cookie-based, rate limits. Do not expose session via localStorage.
- GET /me/bootstrap — authenticated package snapshot, customer draft, event metadata and permitted actions.
- PATCH /draft — optimistic version check, server-side answer validation (partial drafts), update last saved timestamp.
- POST /assets/upload-intent — authorized restricted upload, size/type limits, private storage; return short-lived scoped upload target. Verify completion server-side before linking.
- POST /submit — conditional validation and required asset permission, freeze answers/package. Free route requires verified event eligibility.
- POST /checkout — create Stripe Checkout server-side with expected amounts, metadata and valid return URLs; no secret embedded in page. Reuse idempotency key.
- POST /webhooks/stripe/checkout — verify event signature and amounts/products against expected order; handle pending/failed/canceled/expired, duplicate/out-of-order events, subscriptions and refunds. Retry safely.
- GET /admin/records — authenticated MIC staff only, role checks and event filters, audit trails. No public data export.
- POST /admin/generate — bounded queued generation job, input validation and artifact generation, no publication.
- POST /admin/qa or /admin/revise — authorized review, immutable versions, factual review and revision limit.
- GET /preview/:id — require customer or admin authorization; CSP/sandbox, noindex, and expiring access. Avoid serving generated arbitrary script on admin origin.
- POST /approve — authorized customer verification and exact generation version approval; enforce state machine.
- POST /delivery — only approved version, secure links, Resend idempotency and explicit recipient verification.
- POST /leads/:siteId — per-active-site validation, rate limiting, spam prevention and consent; route to correct owner, send prospect acknowledgment after durable submission. Do not classify or reject leads silently; display clear errors and test actual owner delivery.

## Account setup to be approved

1. Confirm GitHub Pages source is main and verify branch protection / Actions before any merge.
2. Create isolated backend service and database/storage in owner-controlled accounts, with separate development and production environments and documented monthly cost bounds.
3. Add environment variables in provider settings — never send credentials in a chat or commit them. Suggested names: GROWTH_DATABASE_URL, GROWTH_STORAGE_BUCKET, GROWTH_SESSION_SECRET, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_EVENT_PRICE_ID, STRIPE_LAUNCH_PRICE_ID, STRIPE_MANAGED_PRICE_ID, RESEND_API_KEY, RESEND_FROM, OPENAI_API_KEY, OPENAI_MODEL, ALLOWED_ORIGIN, APP_BASE_URL. Separate Resend and Stripe test configuration. Use the minimum necessary API permissions.
4. Confirm launch service scope, response time, hosting and domain renewal responsibilities, managed maintenance limits, email usage and opt-in policies, cancellation/refund terms, pricing and tax treatment. Confirm current public website package scope and CTA routing. Do not alter those prices without approval.
5. Create and verify the privacy notice, terms, consent language, customer data retention and deletion procedure. Review applicable laws with appropriate advisors where needed.

## Production acceptance gates

- Verify event registration webhook, one-time email link exchange, invalid and expired links, user isolation, resume across devices, admin login/MFA, restricted permissions, upload abuse prevention and deletion.
- Test all three fictional businesses with different service areas, logo colors, mobile layout and platform choices; then have owner approve. Verify generated content has no invented jobs, certifications, reviews or guarantees.
- Run checkout in Stripe test mode for self-launch, $249 launch and $150/month managed, declined card, canceled/expired checkout, duplicate webhook, delayed confirmation, refund/cancel rules, and three-month commitment enforcement. Confirm charges are not triggered by client-side actions.
- Generate assets via the approved OpenAI configuration; verify no secret leaks, enforce cost bounds, and validate all outputs. Check media permission, accessible links, mobile, page speed, SEO metadata, semantic markup, quote form, spam prevention, and actual acknowledgment/delivery.
- Send test-only emails via verified Resend sender; validate expiring download/preview links, wrong customer denial, expiration/reissue, and duplicate delivery protections.
- Download a ZIP, unpack, run on a clean static host, and verify ownership/portability. Confirm self-launch instructions with an actual hosting provider. Validate launch with a test domain, existing DNS rollback and email record preservation, no live changes.
- Obtain explicit owner approval before publishing/merging, and before any production payments or email sends. Release from a reviewed commit with rollback plan. Do not alter CNAME, chatbot, Formspree or Calendly.

## Later enhancements

AI chat assistants and instant quote tools are separate optional, confirmed products, not event deliverables. Photography/content capture is a potential future service (proposed $250–$300 session; photographer compensation and session scope to be confirmed). Keep actual content organized by customer, date, project and permissions. No photography offer is activated in this prototype.


## Implementation onboarding (added to the demo)

Production must store implementation answers and task status in a separately authorized private record, not the delivered website or public ZIP. Deliver vendor-specific instructions through an authenticated customer portal after verified payment; require customer cost approval before any delegated purchase. Configure MIC's actual delegation identity before sending these instructions. Customers create and own vendor accounts, enter their billing details on vendor checkout, and retain recovery and MFA. Use GoDaddy delegated purchase permission only if explicitly authorized; use narrowly scoped Google Workspace admin roles or guided owner setup and retain owner billing control. Confirm licensing, renewal costs and migration scope before changes. Audit delegation and approval, never collect credentials, and revoke temporary privileges after launch; retain only agreed access for managed customers. Test rollback/preservation of existing DNS and mail; validate SPF, DKIM, DMARC, site, SSL and lead routing. Separate technical completion, final publication approval, and managed scope/renewal commitments.
