# Brio Storefront Revamp — Product and Frontend Specification

**Version:** 0.1, 10 December 2026 · **Companion:** [Plan.md](Plan.md) · **Status:** proposed, pending source and business verification.

## 1. Outcome and boundaries

Create a responsive B2B storefront where a visitor can identify Brio’s Google Workspace and Microsoft 365 offerings immediately, find an appropriate plan, understand its price and commitment, and enter the existing purchase flow or contact Brio. The frontend should strengthen trust through verified partner and service information.

The work covers the landing and product-discovery experience and compatible UI improvements to its purchase entry points. It does not redefine pricing, catalogue availability, authentication, payment, fulfilment, or vendor sign-in. The local repository has a runnable frontend draft but no active commerce source, so integration details below describe required behavior and interfaces, not a chosen commerce framework or API.

## 2. Users and primary tasks

- **First-time buyer:** understand which ecosystem and entry-level plan supports business email and collaboration; ask for help if unsure.
- **Growing team:** compare adjacent tiers, see licence quantity and term implications, add users or upgrade through the supported route.
- **IT buyer:** locate an exact SKU, inspect eligibility and material capabilities, and proceed quickly to purchase.
- **Assisted buyer:** understand Brio’s role and reach a real sales/support channel for procurement, migration, or deployment questions.

Success paths: `landing → ecosystem → plan comparison → product → existing order route`; `landing → direct plan search → existing order route`; and `landing → guidance/contact`. Search and login remain available for returning customers.

## 3. Information architecture and content

### Global navigation

Use the approved Brio logo as Home. Expose Google Workspace and Microsoft 365 as direct top-level destinations, followed by Explore Plans, Why Brio, FAQs, and Contact/Support. Preserve Search and Log In; preserve a cart/account control if the handed-off application actually has one. A compact sticky header is acceptable only if content and anchor targets remain visible. On mobile use a labelled menu with the same destinations and an obvious close action.

### Landing page

| Order | Section | Visitor question answered | Primary action |
| --- | --- | --- | --- |
| 1 | Hero | What is sold here and why Brio? | Explore plans |
| 2 | Equal ecosystem discovery | Google or Microsoft? | View that ecosystem’s plans |
| 3 | Plans and comparison | Which tier and what does it cost? | Buy Now for a specific SKU |
| 4 | Other offerings | Is my exact product or add-on available? | View product or enquire |
| 5 | Why Brio and process | Why buy here and what happens next? | Talk to an expert |
| 6 | FAQs and footer | What are the terms and how do I get help? | Explore plans / Contact |

The hero should say, in substance: “Google Workspace and Microsoft 365 for your business, with help choosing, purchasing, and getting started.” Use one primary “Explore plans” action and one secondary “Talk to an expert” action. Treat exact copy as editorial work; avoid unsupported “instant activation,” savings, or service guarantees.

Ecosystem discovery uses two equally sized options with a concise use-case description, recognisable approved identity, and direct plan action. Do not make either vendor’s plans depend on scrolling past the other vendor’s full catalogue. Search results must identify the ecosystem and relevant SKU.

Plans are grouped within their ecosystem. Initially prioritise verified business suites: Google Workspace Business Starter/Standard/Plus and Microsoft 365 Business Basic/Standard/Premium, while retaining Business Essentials and all other live offerings in suitable grouped sections. Copilot, Apps, Office enterprise, and frontline SKUs remain findable. Do not remove a product because it is lower priority visually. Use the authoritative catalogue export to settle names, groups, order, and availability.

Each plan summary shows name, suitable audience or key use case, 3–5 differentiating benefits, price basis, term, tax statement, eligibility where material, and a SKU-specific Buy Now action. Include a “View details” disclosure for longer verified capabilities. Do not import long vendor feature dumps into the default card. No promotional badge or crossed-out price without a live valid offer and a clear original-price basis.

### Comparison and guidance

Show the material differences directly in separate Google and Microsoft plan summaries: email, storage, apps/access, meetings, security/admin, and notable plan-specific capabilities where verified. Keep the summaries scannable on narrow screens. Avoid comparison tables, tabs, and needs filters unless later testing shows a specific customer problem they solve.

### Brio, process, FAQ, and footer

Why Brio presents verified partner status and concrete assistance with selection, procurement, setup, migration, or support as applicable. Partner logo use and exact credential wording require approval. Explain the actual sequence: choose plan, configure licences/term, create or use account, review/place order, complete vendor sign-in and fulfilment where applicable. Use conditional language for assistance not included with every purchase.

FAQs should prioritise choosing plans, term/billing/tax, licence activation, adding users, renewals, transfers, migration, and support. Answers must come from the operational owner; current live FAQ answers are not a substitute for validation. Include only questions with useful confirmed answers. Footer retains confirmed product, contact, support, company, and legal destinations. Existing [contact page](https://www.briotech.com/contact-us/) and live phone/WhatsApp links are candidates to preserve after verification.

## 4. Catalogue and pricing requirements

The current live site shows these entries; the list is a **baseline audit, not a complete or approved data feed**:

- **Google Workspace:** Business Starter, Business Standard, Business Plus.
- **Microsoft featured:** Business Essentials Powered by Microsoft 365; Microsoft 365 Business Basic, Business Standard, Business Premium; Copilot for Microsoft 365.
- **Microsoft other:** Microsoft 365 Apps for business and Apps for enterprise; Office 365 E1 (no Teams), E3 (no Teams), E5 without Audio Conferencing; Microsoft 365 F1.

The display layer needs, from the existing product source where available: stable product ID and vendor; active/purchasable state; public name; category and sort priority; audience summary; verified features and caveats; locale/currency; numeric price and price basis; billing cadence; commitment term; discount/original-price validity; tax treatment; licence minimum/maximum; available variants; and exact order destination. If any field is absent, define a safe UI fallback with the product owner. Never show a fabricated value or a bare ₹0 during loading. A failed price fetch must show an explicit unavailable state and prevent misleading purchase action until valid data returns.

Make the relationship between monthly equivalent and annual payment explicit. The observed Google Business Starter path showed a monthly storefront amount and an annual order total; labels must explain this accurately from live data. Tax-exclusive amounts must say so adjacent to the amount. Recalculate when quantity or term changes using the existing pricing service, never frontend arithmetic that can diverge from checkout.

The live Google Business Starter feature list includes an apparent Microsoft-app statement; audit all feature copy against the SKU source and current vendor terms. Similarly audit dated Microsoft feature references before publication. Do not infer vendor entitlements from app icons alone.

## 5. Interactions and purchase continuity

- All header/section anchors work, including after a sticky header offset. Ecosystem links take the visitor directly to the relevant plan group; URL state should be shareable if the existing router supports it.
- Search retains current working behavior. Results identify the product and vendor; empty and loading states are clear.
- Buy Now always uses the existing product ID and order path, including existing `/order/google/{id}/IN` and `/order/microsoft/{id}/IN` route patterns where confirmed. Do not construct destinations from display names.
- Preserve required domain, quantity, term, account, order review, vendor sign-in, payment, and fulfilment steps. Do not alter the order state machine in a landing-page redesign.
- Contact actions use an agreed, working destination and convey whether they lead to sales, support, or general contact. Phone and WhatsApp links have clear accessible names.
- FAQ disclosures are keyboard operable, announce expanded state, and preserve a sensible reading order. Links and buttons must be semantic controls, not click handlers on visual text or images.
- Loading, empty, fetch-error, and unavailable-product states must keep layout stable and explain the next action.

## 6. Design and accessibility direction

Base the design system on approved Brio assets. The current Brio website uses Montserrat, a black/white identity, and a yellow action accent. The local draft uses these observed choices; asset and usage approval remain to be confirmed. Use a neutral canvas, dark readable text, restrained borders and subtle shadows, with yellow selectively for primary actions.

Define reusable tokens for text sizes/line heights, spacing, widths, colour roles, borders/radii, elevation, focus ring, and motion. Establish one main heading, logical section headings, compact pricing typography, consistent card padding, and one clear primary action per decision point. Respect reduced-motion preferences. Avoid stock photography and decorative effects that compete with price, plan differences, or trust information.

Target WCAG 2.2 AA where practical: readable contrast; visible keyboard focus; semantic landmarks/headings; accessible form labels and validation; controls at usable touch sizes; error messages associated with fields; meaningful logo/product alt text; and comparison content readable by screen readers. Validate at roughly 360–430 px mobile, tablet, laptop, and desktop widths; layout should reflow, not merely scale down. The mobile menu, pricing, comparisons, and purchase actions require deliberate compact patterns.

## 7. Frontend structure once source is available

Keep the current framework, router, styling approach, and data integration unless the audit identifies a specific blocker. Likely reusable UI boundaries are `Header`, `Hero`, `EcosystemChoice`, `PlanGroup`, `PlanSummary`, `PriceDisplay`, `PlanComparison`, `OtherOfferings`, `TrustSection`, `FAQ`, and `Footer`. These are conceptual names; adapt to the repository’s conventions. Put verified editorial copy and comparison metadata in an appropriate content layer, and transactional data in the existing product/pricing source. Do not duplicate SKU prices, IDs, or order logic in component code.

Track core funnel events if analytics already exist: ecosystem choice, plan detail open, comparison engagement, Buy Now, contact, and checkout completion. Use current consent and analytics conventions. No new tracker is assumed.

## 8. Acceptance criteria

1. At desktop and mobile entry, both Google Workspace and Microsoft 365 are visible or reachable through clearly labelled primary navigation without opening an ambiguous vendor selector.
2. A visitor can reach each observed active SKU through the landing page, search, or clearly labelled catalogue group. The final product-to-route inventory matches the authoritative active catalogue.
3. The key differences among Google Starter/Standard/Plus and Microsoft Basic/Standard/Premium are understandable without reading full feature dumps; comparison remains within an ecosystem.
4. Every displayed price matches the authoritative feed and states currency, per-user or per-licence basis where applicable, billing cadence, term, and tax treatment. No loading or error state presents ₹0 as a valid offer.
5. Each Buy Now action opens the correct existing order route; login and the safe test purchase flow progress as before. No backend contract or payment behavior is silently changed.
6. Header, search, anchors, contact links, FAQs, and responsive navigation work with mouse, touch, and keyboard. Focus is visible, and critical content is available to assistive technology.
7. All Brio credentials, support promises, operational steps, plan features, and FAQ answers have an owner-approved source. Unsupported statements are removed or clearly qualified.
8. Visual QA finds no clipped prices/actions, overflow, competing CTA emphasis, or major alignment/spacing inconsistencies at the specified viewport classes.
9. The completed frontend starts locally with documented commands and is inspected in a browser at the specified viewport classes before delivery.

## 9. Open items before implementation

Provide the active frontend repository, build/run instructions, test or staging access, catalogue export/API contract, order-flow owner, approved Brio assets and partner-mark permissions, current analytics, and legal/support content owner. Confirm any change to live SKU availability, pricing model, product claims, or order workflow through those owners before coding. Until then, this spec is a concrete UX and frontend target with explicit verification gates, not an assertion that the live site’s current claims are correct.
