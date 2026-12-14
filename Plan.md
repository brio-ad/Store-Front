# Brio Storefront Revamp — Plan

**Status:** Planning only · **Audit date:** 10 December 2026 · **Scope:** customer-facing UX and frontend, preserving the existing commerce system.

## 1. Starting point

The local repository now contains a runnable storefront design draft and these planning documents, but not the active commerce application, catalogue feed, or checkout integration. The live [Brio storefront](https://store.briotech.com/) remains the observable implementation reference for those systems. The draft is a design review artifact; the active code, APIs, and data ownership must be supplied before it can replace the production storefront.

### Live experience audit

- The default view is Microsoft. Google Workspace is available through a compact Microsoft/Google selector in the header; the two ecosystems are not discoverable together on arrival.
- Header controls currently include the Brio logo, search, ecosystem selector, and Log In. The footer exposes sales, support, billing, social, and WhatsApp links. A cart control was not observed on the landing view.
- The hero promotes one Microsoft business-email offer with a large dark image, yellow accents, and two calls to action. The page then uses long, horizontally paginated product cards under “Featured Services” and “Other Services.” This makes tier differences and the full catalogue hard to scan.
- Observed Google catalogue: Workspace Business Starter, Business Standard, and Business Plus. Observed Microsoft featured catalogue: Business Essentials Powered by Microsoft 365, Microsoft 365 Business Basic, Business Standard, Business Premium, and Copilot for Microsoft 365. Observed Microsoft “Other Services”: Microsoft 365 Apps for business, Apps for enterprise, Office 365 E1 (no Teams), E3 (no Teams), E5 without Audio Conferencing, and Microsoft 365 F1. These are observations, not an authoritative SKU export.
- Both ecosystems’ Buy Now actions open an `/order/{ecosystem}/{product-id}/IN` subscription setup route. The visible journey has subscription details, account creation, order review, vendor sign-in, and fulfilment status. Google asks for a domain and licence quantity; Microsoft shows quantity. The order summary displays a one-year term and tax-exclusive amount. No payment, account creation, or final order was attempted.
- Live copy contains at least one apparent cross-ecosystem error: the Google Business Starter card mentions Microsoft 365 apps. The Google order summary resolved from a temporary ₹0 loading state; the Microsoft sample remained at ₹0 during the short read-only check. Verify pricing loading and blocking behavior before launch.
- Brio’s visible identity uses a black logo, white surfaces, and a vivid yellow accent. Product icons and a Brio footer logo exist on the live site. Source assets, font licences, and official partner marks are not available locally.

## 2. Product strategy

Serve two customer paths from the first screen: **I know my product** and **Help me choose**. Show Google Workspace and Microsoft 365 together, with equal prominence. Keep discovery, comparison, and purchase within each ecosystem; do not label tiers across vendors as equivalent. Move supplementary products into a compact grouped catalogue below the primary business suites.

Proposed landing order:

1. Compact header with visible Google Workspace and Microsoft 365 links, Explore Plans, Why Brio, FAQs, contact, and existing account controls.
2. Focused hero: Brio’s role, both ecosystems, one primary Explore Plans action, one expert contact action.
3. Equal Google/Microsoft discovery choices with a short “best for” explanation and direct plan anchors.
4. Plan discovery with an ecosystem switch, scannable tier summaries, live price/term labels, direct Buy Now routes, and detail disclosure. Show a sensible first set, then all verified offerings in grouped views.
5. Concise, within-ecosystem plan differences shown directly in the plan summaries, including on mobile.
6. Other products and services grouped by customer need (apps, frontline/enterprise, AI/add-ons, migration/support), including only verified catalogue entries.
7. Why Brio with sourced partnership and service claims; short purchasing steps based on the real order flow.
8. Relevant FAQs, final plan/contact action, and useful legal/contact footer.

## 3. Work sequence and gates

### Phase 1 — Complete the audit

Obtain the current frontend repository and approved brand assets. Map framework, routes, components, styling, product/pricing source, API contracts, auth, order, payment, analytics, and responsive behavior. Export the complete active catalogue and identify product IDs, eligibility, billing terms, tax treatment, and each Buy Now destination. Walk through both order flows in a safe test environment. Capture baseline desktop/mobile screenshots and a product-to-route inventory. **Gate:** every existing SKU and purchase entry point is accounted for.

### Phase 2 — Confirm UX and information architecture

Validate the section order and two customer journeys against real catalogue data. Write plain-language tier distinctions, content priorities, and CTA rules. Decide whether a lightweight needs filter genuinely helps after testing a simple comparison first. Confirm support and enquiry channels, legal links, and the actual activation/onboarding journey. **Gate:** first-time and returning buyers can locate a relevant plan without opening unrelated product details.

### Phase 3 — Define the design system

Inspect approved logo, colours, fonts, and partner-mark rules. Define responsive widths, type scale, spacing, surfaces, focus states, buttons, form controls, cards/rows, comparison, FAQ, and loading/error states. Use Brio yellow selectively for actions and emphasis; favour readable neutral surfaces. **Gate:** desktop and mobile layouts are specified for the core purchasing path.

### Phase 4 — Implement frontend

Adapt the existing application when source is available. Build reusable navigation, ecosystem discovery, plan presentation, pricing, comparison, service group, FAQ, and CTA components. Drive product content and prices from the existing source, keeping current product IDs and order routes. Preserve login, order, payment, and vendor sign-in integration. Add progressive disclosure and responsive layout without changing checkout semantics. **Gate:** every visible Buy Now action reaches the correct existing order route with valid data.

### Phase 5 — Validate and refine

Start the application locally using the repository's documented commands and inspect the running experience in a browser. Review desktop, laptop, tablet, and narrow mobile layouts; keyboard and screen-reader paths; contrast and focus; page hierarchy; loading and error states. Test all navigation, search, login, product routes, contact links, quantity/term display, tax language, FAQs, and safe checkout progression. Compare the final SKU inventory against baseline. Review copy with Brio for partner credentials, product features, billing, migration, support, and FAQ claims. **Gate:** acceptance criteria in `spec.md` pass in the locally running build, with no known broken purchase path or missing SKU.

## 4. Dependencies and decisions

1. **Source handoff:** the local draft does not include the active commerce application. Obtain its source and environment instructions before integrating the redesign.
2. **Catalogue authority:** confirm which live products are sellable, their IDs, variants, prices, billing terms, eligibility, and whether Google Workspace has additional offerings hidden from the observed view.
3. **Pricing display:** resolve whether “₹/Monthly” means monthly billing or a monthly equivalent for an annual commitment; confirm tax and discount rules. Do not publish ambiguous or zero loading prices.
4. **Claims:** verify exact Google/Microsoft partner titles and permitted logos, Brio-provided services, activation workflow, contact channels, and legal links. Current website copy is evidence of existing messaging, not approval for new promises.
5. **Measurement:** establish baseline funnel metrics (ecosystem selection, plan views, checkout starts, completed orders, contact enquiries) and any analytics constraints before judging conversion change.

## 5. Deliverables

This stage produces `Plan.md` and `spec.md`. Following review and source handoff, implementation should deliver the responsive frontend, a catalogue and route mapping, design tokens/components, local run instructions, and validation results from the running application. No production change is part of this stage.
