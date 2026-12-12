# KapeKultura — Development Handoff

**Updated:** 2026-12-12 (Philippines)  
**Current source:** V9.3, verified from GitHub `main`  
**Repository:** https://github.com/laarne/kapekultura  
**Public site:** https://laarne.github.io/kapekultura/  
**Verified `index.html` blob SHA:** `b426c87d2d0f8a48a642993d6b33cd734653d0ca` (288,646 characters)

## 1. Project goal and non-negotiables

KapeKultura is a Filipino specialty-coffee e-commerce UI prototype for an HCI laboratory activity. It sells simulated coffee bean bags and café drinks, with recurring bean subscriptions. Its differentiator is the **Personal Barista**, an interactive recommendation guide that must be immediately visible and usable on the homepage. Do not bury it behind a “Take a quiz” button.

- Keep the current static GitHub Pages deployment. No backend, database, authentication, live payments or paid AI service is required. Laravel was initially discussed but is not used in the deployed build. Do not introduce it unless the instructor requires it.
- Preserve the five required pages: home, catalog, product details, shopping cart, checkout. Keep order confirmation and additional features functional.
- Mobile-first, readable, restrained commercial design. Avoid generic AI-style layouts, oversized typography, low-contrast text, unnecessary cards, repeated headings and continuous animations.
- Preserve all 25 products and existing cart/favorites/compare state where practical. Use Philippine pesos and clearly label simulated operations.
- Inspect the current repository before editing. Do not restore older V5–V8 files or blindly replace `main`.

## 2. Current implementation

HTML, CSS, vanilla JavaScript and localStorage are combined in root `index.html`; navigation uses URL hashes such as `#catalog`, `#product/14`, `#cart`, `#checkout`, `#quiz`, `#compare`, `#saved`, `#orders`, `#trace/1`. Traceability applies to bean IDs 1–10, not prepared drinks. GitHub Pages is configured to deploy `main` from `/ (root)`; no build command is needed.

Existing functions include `products`, `ASSETS`, `image(x)`, `home()`, `catalog()`, `setFilter()`, `catalogResults()`, `productPage()`, `drinkPage()`, `matches()`, `quiz()`, `answer()`, `editAnswer()`, `finishEarly()`, `addCart()`, `editCartLine()`, `totals()`, `drawer()`, `checkout()`, `placeOrder()`, `ordersPage()`, `toggleSubscription()`, `tracePage()`, `render()`, `captureFocus()` and `restoreFocus()`.

Existing features: 10 bean products and 15 prepared drinks; category/search/filter/sort; roast/grind and drink customization; favorites; comparison mode; rule-based barista; editable cart; simulated checkout, receipts and order history; subscription pause/resume; sample batch records with 10 QR codes; responsive navigation and reduced-motion-aware animations.

## 3. P0 — Replace blurry product photography

**Confirmed root cause:** all 25 current product images decode to only 236 × 236 pixels. They were cropped from a single 5 × 5 generated collage. V9.3 only mitigates stretching: it marks legacy photos as `thumbnail`, limits their displayed size and disables their zoom. This does not restore image detail.

The latest `image(x)` looks up `window.KK_HD_PHOTOS?.[x.id]` before falling back to `ASSETS[x.image]`. No external HD asset script is loaded in the verified HTML. A new high-resolution Spanish Latte image was generated in chat, but is not in GitHub. The accompanying `spanish-latte-hd.webp` can be supplied to the next agent as a seed asset for product 14.

Implement permanent fix:
1. Create actual independent product photos (at least 1000 × 1000 pixels each; use 1024–1536px sources where possible). Do not upscale the old collage or rely on CSS sharpening.
2. Maintain coherent KapeKultura branding, lighting, backgrounds, framing and product-specific packaging/flavors. Use generated images only as illustrative prototype assets.
3. Export optimized WebP files to `assets/images/` with stable descriptive names. For example, `spanish-latte-iced.webp`. Aim for roughly 80–180 KB per detailed image, depending on quality. Generate smaller 320–480px thumbnails for catalog cards; use `srcset`/`sizes` or appropriate per-context sources. Keep explicit dimensions, lazy-load below-fold images, and load the initial visible product image promptly.
4. Update the image resolver and all consumers (catalog, detail, barista, cart, favorites, compare, traceability). Use relative paths compatible with the `/kapekultura/` GitHub Pages subpath. Do not declare 1000px dimensions unless they match the real asset.
5. For drinks with both hot and iced options, use separate accurate photos and switch when temperature changes. Do not pass off an iced drink photo as hot. Keep the selected state and price intact.
6. Verify all images load on the deployed site, no 404s, proper aspect ratio, sharp at desktop/mobile/2× pixel density. Remove base64 fallbacks only once replacements are verified.

### Product ID mapping

| IDs | Products in order |
|---|---|
| 1–5 | Benguet Arabica; Batangas Barako; Mt. Apo Arabica; Bukidnon Robusta; Sagada Arabica |
| 6–10 | Sultan Kudarat Robusta; Cavite Excelsa; Kalinga Robusta; House Espresso Blend; Davao Honey Arabica |
| 11–15 | Americano; Café Latte; Cappuccino; Spanish Latte; Vanilla Latte |
| 16–20 | Caramel Macchiato; Café Mocha; Cold Brew; Iced Ube Latte; Coconut Latte |
| 21–25 | Espresso; Coffee Frappe; Orange Espresso Tonic; Flat White; Hazelnut Latte |

## 4. P1 — UX and correctness regression audit

The strict V8 assessment was 63/100 (subjective, not the instructor's grade). Target 85+/100 only after retesting. V9 added a compact lighter barista, context-sensitive filters, compare mode, focus restoration, editable cart lines, sticky mobile purchase action, receipts and demo subscription controls. The original V8 issues should not regress.

- Barista: retain hard budget and temperature constraints; do not silently relax them. Allow early results after three answers, editable preference chips and explicit explanations for partial/no matches. V9 currently truncates later answers when editing an earlier answer; consider preserving compatible answers. Keep roast separate from drink strength. Recommendation logic is simulated, not actual AI.
- Catalog: compact search/filter/sort toolbar; avoid conflicting bean/drink filters; maintain selected filter visibility; consistent card alignment and reachable compare action.
- Product: sensible defaults, correct variant photos, accurate surcharges and quantity totals, sticky mobile CTA that does not cover navigation/content; preserve keyboard focus and scroll position during edits.
- Cart/checkout: correct cart merging/edit/removal, discount and shipping rules, visible totals, recoverable form validation. Check 30-per-configuration limit and prevent silent quantity loss. Verify confirmation and empty states, receipt details, demo order history and subscription pause/resume. Do not persist actual names, phone numbers, email or delivery addresses.
- Traceability: verify each of the 10 QR codes decodes to the correct deployed bean batch URL. No actual blockchain, farm verification or payments should be claimed.
- Accessibility: keyboard-only navigation, focus restoration, labels, visible focus, contrast, touch targets, dialog close/Escape and focus return, reduced motion, no horizontal overflow. Test the actual browser rather than assuming CSS guarantees compliance.
- Branding: reconcile site and packaging logo; avoid another superficial color-only redesign. Preserve existing subtle motion and remove unnecessary duplication.

## 5. P2 — Maintainability

Refactor the accumulated CSS overrides and monolithic HTML only after preserving behavior. Prefer simple static modules: `css/design-system.css`, `css/components.css`, `css/animations.css`, `js/products.js`, `js/barista.js`, `js/cart.js`, `js/app.js`, `assets/images/`, `assets/icons/`. A framework migration is optional, not a requirement. No build process is preferred; if using Vite, configure the correct base path and GitHub Pages workflow. Design references: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill and https://github.com/anthropics/skills/tree/main/skills/frontend-design.

## 6. Test evidence and release checklist

Previously reported V9 source-level checks: 840 complete preference combinations, zero out-of-budget or wrong-serving recommendations and zero zero-score results presented as personalized matches; 84 combinations with no budget/serving match; 109 with alternatives only. Retest these cases (and early-result paths) against the current source. These are not real-user usability results.

Known price test: Spanish Latte ₱165 + Large ₱30 + oat milk ₱25 = ₱220; quantity 2 = ₱440; delivery ₱65 = ₱505. Bean subscription example: ₱380 × 90% = ₱342. Demo shipping is ₱65, free from ₱999 subtotal; WELCOME5 is a simulated 5% discount. Confirm actual behavior against `totals()`.

Before release:
- [ ] Clone/fetch latest main; capture baseline screenshots and commit SHA.
- [ ] Test 320, 390, 768 and 1440px viewports, plus real mobile if available.
- [ ] Verify all routes, direct hash navigation, browser back/forward, refresh persistence, and full home → barista/catalog → customize → cart → checkout → confirmation journey.
- [ ] Test filter conflicts, recommendation edge cases, cart edits, subscriptions, order history, promo, invalid/empty checkout, QR links and every product image.
- [ ] Check console, network errors, keyboard navigation, reduced motion and page overflow. Document defects and screenshots; do not mark untested checks passed.
- [ ] Commit reviewed changes to the existing repository; confirm GitHub Actions Pages deployment success and open the actual public URL. Latest V9.3 deployment not independently reverified in this handoff.

## 7. Academic deliverables

The earlier laboratory guideline review identified five main pages, a prototype link/file, CO1 written explanation (100–150 words), CO3 emerging-technology analysis (150–250 words), and a 5–10 minute demonstration. Check `LIE_LAB2-ACTIVITY.pdf` against the instructor's current requirements before submission. The two written outputs and presentation are not confirmed complete. Explain that AI/barista scoring, traceability, orders and subscriptions are simulated; do not claim production readiness.

**Next agent:** Start with P0 and the latest GitHub source. Implement and test changes, not just a plan. Report exact files changed, test evidence, unresolved limitations, commit and deployment status. Do not declare the blurry-image issue fixed until the actual high-resolution files are served.
