# Brio storefront redesign

A static, responsive frontend with vendor and product routes:

- `/` — Brio home and platform discovery
- `/google` — Google Workspace overview, plans, related services, FAQs
- `/microsoft` — Microsoft 365 overview, plans, related services, FAQs
- `/product/microsoft-365-business-standard` — sample product detail page
- `/product/<product-slug>` — detail pages for six Business suites and eight additional Microsoft offers

The design uses Montserrat, Brio’s public logo and yellow on Home, plus Google and Microsoft color accents on their respective pages. The pages use shared navigation and styles, native FAQ disclosures, and direct plan links to Brio’s existing order routes.

## Run locally

```powershell
npm run build
npm start
```

Open <http://localhost:4173>. No package installation is required. `npm run check` validates JavaScript syntax.

## Content and pricing

The catalogue reflects the [Google store](https://store.briotech.com/?service=google) and [Microsoft store](https://store.briotech.com/?service=microsoft) on 14 December 2026. The three Google plans and eleven Microsoft offers are a static snapshot. Edit `catalogue.mjs` for the eight additional Microsoft offers, which link to the store until direct order URLs are verified.

Edit `site-data.mjs` for plan cards and order URLs, and `product-data.mjs` for detail-page copy, grouped applications, features, specifications, requirements and FAQs. Then run `npm run build`. Product pages use a shared renderer in `build.mjs` and styles in `product.css`; a CMS or catalogue can replace the data module. The build fails if critical product content or a purchase route is missing. The six core plan prices and order destinations were checked against Brio’s live store on **10 December 2026**. The cards show the store’s displayed monthly figure. Billing term, taxes, quantity, and final payable amount must be confirmed in the live order flow. Product features are condensed from the [Google Workspace](https://workspace.google.com/pricing.html) and [Microsoft 365](https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing) plan pages.

## AI entitlement sources

AI plan claims were checked on **10 December 2026**. [Google Workspace pricing](https://workspace.google.com/pricing.html) lists Gemini in Gmail and Gemini chat on Starter, with broader Gemini in Workspace and expanded Gemini Notebook access from Standard upward. Starter has basic Gemini Notebook access. [Google Antigravity](https://antigravity.google/docs/workspace/) is separate from Workspace subscriptions; a Workspace account may receive a limited starter quota if its administrator permits access. Microsoft lists [Copilot Chat](https://learn.microsoft.com/en-us/bing-chat-enterprise/manage) for eligible Basic, Standard, and Premium users. [Copilot connected to Microsoft 365 apps and work data](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options) requires an additional licence or a plan with Copilot. Availability may vary by account, admin settings, and region; verify the actual SKU entitlements before launch.

## Before a live launch

Replace the dated price snapshot with Brio’s authoritative catalogue and pricing service. Confirm SKU IDs, product availability, entitlements, billing terms, taxes, brand permissions, and the complete purchase flow with the commerce owner. The current frontend is a locally runnable design preview; it does not replace the existing commerce backend.
