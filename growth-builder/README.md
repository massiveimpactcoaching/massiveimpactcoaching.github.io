# MIC Growth Builder — Phase 1 development prototype

**Not production-ready. Do not publish, merge or use real customer information yet.** This is a browser-local demonstration on a separate Git branch. No live deployment, chatbot, intake form, CNAME, DNS, existing pricing or Calendly integration has been changed.

## Review it locally

1. On GitHub, select the `feature/mic-growth-builder` branch. Download the branch ZIP and extract it.
2. Open `growth-builder/index.html` in your web browser. Alternatively, if Python is installed, run `python -m http.server 8000` from the extracted repository and open `http://localhost:8000/growth-builder/`.
3. Select **Developer demo options** and load the fictional mowing, landscaping, and hardscape examples. Or start a fresh event questionnaire.
4. Choose a launch option; the paid path explicitly simulates checkout with no payment. Submit.
5. Open the demo dashboard, open the submission, and generate the draft. Review the website and downloadable text assets. Use the revision request/approval controls and download the approved ZIP. Optionally mark delivered locally; this does not send email.
6. Use **Package settings** to vary feature scope for new fictional records. Existing records keep their feature snapshot.

The existing website logo, font family, and palette are reused. If external fonts are unavailable, the screens use system fonts. Local drafts and compressed uploaded images are stored in browser localStorage (not private storage, not synchronized, and may be wiped). Upload only authorized, fictional assets. Clear local demo data afterwards. The dashboard has **no authentication**. The event package has **no verified eligibility**. Do not share a production link to the prototype.

## What is implemented

- A mobile-responsive, 20-step event questionnaire with conditional fields, required-field checks, progress, back navigation, local autosave and resume. A logo and up to six photos may be selected and resized locally. Color suggestions are derived from the logo when possible.
- Configurable feature sets and conditional discovery questions. Existing Starter/Standard/Full package names are used only as internal scope tests; their exact paid entitlements, page counts, embedded bots and current website prices need reconciliation before exposing purchases.
- Original, parameterized one-page website HTML with four visual directions, actual supplied assets, business-specific copy, service and location information, optional FAQs and articles, and a configurable inquiry form collecting services, ZIP, timing, optional budget, details and consent. The preview does **not** send or acknowledge leads. Production requires a server-side form integration and testing.
- Local SEO draft metadata and valid JSON-LD when included, noindex safety in the preview, and a self-launch checklist. All claims and search indexing settings must be reviewed.
- Three educational articles, configurable 60-day calendar (26 posts at the default three/week), platform-specific versions, email campaign, brand guide, Google Business checklist, and photo/video guide for the event package. These are starting drafts, not AI-generated final copy. They must be editorially reviewed, factual, tailored and approved.
- Complimentary self-launch, $249 done-for-you launch (third-party costs separate), or $150/month managed with a three-month minimum ($450 minimum), implementation and basic hosting included. Selection and payment status are simulated, not verified.
- Local submission dashboard, simulated generation, one revision round, approval, ZIP export, and delivery-email draft. No email or secure download link is sent.
- Browser-free tests for configuration, deliverables, escaping, design variants, and ZIP integrity.

## Paid implementation onboarding

After simulated payment, launch clients complete four technical sections; managed clients receive an additional ongoing-services section. The form reuses the existing business discovery record and saves locally. It includes customer-owned GoDaddy and Google Workspace handoff checklists, direct vendor billing, conditional existing-account questions, review/submit, and a separate internal implementation task checklist on the record. No cards, credentials or MFA codes should be entered. The customer keeps ownership and approves vendor costs and final publication. The checklist only tracks local demo status; it does not perform provider actions.

## Next phase

Read `PRODUCTION-PLAN.md` before any production deployment. Keep the existing Railway chatbot isolated; deploy a separate Growth Builder backend with owner-controlled accounts. Never place API keys, payment credentials, session secrets or actual customer records in GitHub Pages or this public repository. The real backend must replace localStorage-based persistence, demo admin actions, payment simulation and browser-generated publication.

## Test

```sh
node --test growth-builder/tests/*.test.cjs
```

Run the browser smoke test from `growth-builder/tests/browser-smoke.cjs` after installing Playwright and a Chromium browser in your development environment and serving the repository locally. A browser executable can be specified with `CHROME_PATH`. The smoke script is not a substitute for complete production testing.

## Not included

No live customer authentication, invitation issuance, AI generation API, production database, actual Stripe checkout/webhook, automatic emails, cloud file storage, lead acknowledgment, publication, hosting purchases, bot creation, instant quotes, or deployment. Those will be enabled after the integrations, costs, scope and launch have been approved and tested.
