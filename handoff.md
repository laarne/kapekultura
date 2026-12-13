# KapeKultura — Development Handoff

**Updated:** 2026-12-13 (Philippines)
**Current source:** V11 on main, based on V10 at `8e3a31a`.
**Repository:** https://github.com/laarne/kapekultura
**Public site:** https://laarne.github.io/kapekultura/

## Lab Activity 2 checklist

The supplied excerpt asks for five main pages but only numbers four. Keep checkout as the fifth pending any separate Page 5 instructions. Demonstrate with sample data only.

1. Home (#home) includes the brand and logo, navigation, bag link, search above House favorites, categories, seasonal feature and subscription offer.
2. Catalog (#catalog) has images, names, prices, categories, search, filters, sorting and product links.
3. Details (#product/1 and #product/14) include a description, availability, price, quantity and Add to bag. All drinks have a description and demo availability.
4. Shopping cart (#cart) shows editable lines and totals, delivery fee, customer and contact fields, address, payment choices and Place demo order. Add a product first.
5. Checkout (#checkout) provides a dedicated review and submission route. Confirmation and history are additional pages. Cart and checkout share orderForm(). Draft fields stay in JS memory only, clearing on refresh, empty bag or successful order.

Local Chrome checks included homepage search, stock and purchase controls for all products, invalid and successful direct cart submission, draft retention through quantity/promo edits and navigation, absence of test contact data in localStorage, a separate checkout journey and cart width checks at 320/390/768/1440. The supplied excerpt does not confirm any additional written deliverables.

## Guide navigation update

Removed the editable chip strip. Opening choices still enter the guide immediately. From step two onward, select an answer and press Next or See picks. Previous keeps the selected answers, including from results. Switching product family clears incompatible answers. Step four still supports early finish. Reactions now pair a head, cup, brow or smile animation with an accent based on the answer and product family. The final result keeps the celebratory toast. Respect reduced motion. Local Chrome checks covered both routes and families at 320, 390, 768, 1240 and 1440 px, answer edits, early finish, animation and checkout. Update old QA scripts that called answer(i) for every step to use selectReply(i) and advanceQuiz() after the first choice.

## Previous recommendation results and gestures

On screens over 760 px the completed guide shares a title and preference row above Maya and the recommendations. Align both columns at the top and bottom. The mobile layout remains stacked. Local Chrome checks covered both routes, zero through three picks and alternatives at 320, 390, 768, 1051, 1240 and 1440 px. Results use compact rows with uncropped square thumbnails, match explanations and a visible price and Customize action. On narrow screens the price and action sit under the details. The scoring and eligibility rules are unchanged. Maya reacts once per completed step with a tilt, small cup lift, eyebrow raise, nod or final toast and smile. Early finish uses the final gesture. Reduced motion skips these effects. The new SVG groups are in index.html, gestures in js/motion.js and responsive rules in ritual.css. Both asset query versions were refreshed.

Local Chrome checks covered the screenshot preferences at 320, 390, 768, 1051 and 1440 px, all five gestures with motion enabled and disabled, budget edits, early finish, empty results, recommendation combinations and the shopping journey.

## Maya cache fix

Reproduced the missing green panel, joined heading and missing eye tracking by serving the previous styles and motion script with new HTML. Versioned both app stylesheets and both local application scripts in index.html. Update the corresponding ?v= content hash whenever editing these files. Recheck with old unversioned assets cached as well as a fresh browser. Touch and reduced motion intentionally keep a resting gaze.

## Maya illustration follow-up

The user approved an illustrated Maya based on a supplied reference, while avoiding photorealistic people. The inline SVG template in index.html is shared by home, active questions and #quiz. The character blinks, her hair and earring sway, and steam rises from the mug. The introductory animation settles within 4.7 seconds per render. Mouse and pen movement continue to direct the pupils. The guide mirrors Maya to face the choices and places her response beside them. The welcome keeps the original orientation. js/motion.js uses the live SVG transform to account for mirroring, scale and scroll. Touch, pointer exit, window blur and reduced motion restore a resting gaze. Chrome checks covered all four gaze directions, exit, reduced motion and both guide layouts at 320, 390, 768 and 1440 px. The local shopping journey also passed. Keep both homepage buttons text-only. Local Chrome checks at 320–1440 px included layout and guide entry. Five sampled portrait frames were identical in reduced motion and distinct with normal motion. A standalone SVG image failed the reduced-motion check, so keep the artwork inline.

## V11 — Iced ube and coffee origins

Homepage follow-up: removed the bean and cup icons from the two initial Barista choices and centered the labels in index.html and coffeehouse.css. Verified both choices and restart locally in Chrome at 320, 390, 768 and 1440 px. The standalone guide retains its photos.

[Application commit 20d6c25](https://github.com/laarne/kapekultura/commit/20d6c25) · [Pages workflow](https://github.com/laarne/kapekultura/actions/runs/49001040424)

- Keep the site product-led. The user prefers to avoid generated people. No portraits or human scenes are displayed. The old pour and grind files remain unused from V10. Maya is a fictional rule-based guide with a hand-drawn avatar and no chat service. The seasonal feature links to the existing ₱180 Iced Ube Latte. House picks are editorial, with no invented bestseller rankings.
- Added a cup-and-leaf mark, illustrated coffee branch, interactive regional map, brew and demo FAQ (#help), live drink profile, related drinks by flavor overlap and a shipping progress bar. Strength is a taste descriptor. No measured caffeine or sugar data is available. The nine single-origin beans link to their details and sample records. The house blend is intentionally not pinned. Regional markers are approximate. Outline adapted from [Natural Earth 1:50m](https://www.naturalearthdata.com/about/terms-of-use/).
- Application files include index.html, ritual.css, js/coffeehouse.js, js/motion.js, assets/cup.svg, assets/philippines.svg, assets/images/ube-720.webp and ube-1440.webp. The locally hosted assets/vendor/gsap-3.13.0.min.js retains the [GSAP license notice](https://gsap.com/standard-license/). No CDN, build, framework or new storage keys. CSS and GSAP motion respect the system setting. Scroll reveals use IntersectionObserver, and route changes clean up active animations.
- Live verification on 13 December 2026. Pages succeeded and HTML matched blob `1b998d9fcf7f55066ac1fa56167f7faefd62d2cc`. Compared 76 public WebPs with the local files including four unused legacy scenes/sizes. Verified all 66 product decodes, 25 product routes, eight temperature pairs, 2× catalog, 10 QR destinations, 840 complete and 350 partial preference combinations, shopping journey, promo, cart limits, subscription controls and checkout. No errors logged in the photo or route sweeps. Checked home, menu and restart at 320, 390, 768, 1024 and 1440 px, plus the four-width route suite.
- Motion verification in Chrome included the seasonal entry, all three regions, branch stroke, bag progress, drink variant and live reduced-motion switching. One public fixed 200 ms timing assertion failed. A diagnostic showed variable event delivery. Two subsequent runs synchronized to the media change event confirmed that the hero tween stopped, opacity returned to 1 and reduced-mode switching did not animate. No guaranteed response time before browser event delivery. Next priorities are physical phone, Safari, keyboard and screen-reader review and user feedback. No actual sales, caffeine measurements or farm verification are claimed.

## Previous V10 coffeehouse release

[Application commit ba1409b](https://github.com/laarne/kapekultura/commit/ba1409b) · [Pages workflow](https://github.com/laarne/kapekultura/actions/runs/48999801173)

- The homepage opens with “Kape tayo.” and two live Personal Barista choices. The first answer replaces the welcome photo with the next question. Restart restores it. House favorites open in the pictured serving style. Five categories link to the filtered menu. The origin feature links to Benguet traceability and Mt. Apo beans. The subscription feature opens the beans catalog.
- Changed `index.html`, added `coffeehouse.css` and eight responsive WebPs in `assets/images/` (pour, table, highlands and grind in 720 and 1440 widths). The four scenes are generated illustrations, not documentation of a particular café, person or farm. The pastry is a prop. All 25 products and 66 product files are carried forward. Keep Pages at the repository root. No build or new application dependency.
- Impeccable, UI UX Pro Max and Frontend Design informed the layout. The cream background was retained intentionally to contrast with the dark green welcome and origin sections. The origin paragraph contrast was corrected during screenshot review.
- Public verification on 13 December 2026. Pages succeeded. Served HTML matched Git blob `5a79ef38551af8634ad4fa03efb16ab4f7e833a9`. Compared all 74 public WebPs byte-for-byte. Chrome at 320, 390, 768, 1024 and 1440 px showed both first choices without scrolling at 690 px height. Verified restart, all five category links, Benguet batch and subscription links. Local captures of the public homepage are in the parent folder named cafe320.png through cafe1440.png.
- Repeated the V9.4 public browser checks for 840 complete and 350 partial preferences, Spanish Latte checkout journey, promo, cart limits, subscription controls, 25 detail pages, eight serving pairs, 2× catalog and ten decoded QR destinations. The four-width route and image sweeps logged zero errors. These are Chrome checks with reduced motion, not physical-device or cross-browser certification. Next priorities are real phone and Safari testing, assistive technology review and usability feedback on whether visitors recognize the first two choices as a recommendation guide.

## 1. Project goal and non-negotiables

KapeKultura is a Filipino specialty-coffee e-commerce UI prototype for an HCI laboratory activity. It sells simulated coffee bean bags and café drinks, with recurring bean subscriptions. Its differentiator is the **Personal Barista**, an interactive recommendation guide that must be immediately visible and usable on the homepage. Do not bury it behind a “Take a quiz” button.

- Keep the current static GitHub Pages deployment. No backend, database, authentication, live payments or paid AI service is required. Laravel was initially discussed but is not used in the deployed build. Do not introduce it unless the instructor requires it.
- Preserve the five required pages: home, catalog, product details, shopping cart, checkout. Keep order confirmation and additional features functional.
- Mobile-first, readable, restrained commercial design. Avoid generic AI-style layouts, oversized typography, low-contrast text, unnecessary cards, repeated headings and continuous animations.
- Preserve all 25 products and existing cart/favorites/compare state where practical. Use Philippine pesos and clearly label simulated operations.
- Inspect the current repository before editing. Do not restore older V5–V8 files or blindly replace `main`.

## 2. Current implementation

Root `index.html` contains markup, base styles and vanilla JS with localStorage. `coffeehouse.css` contains the V10 visual layer; navigation uses URL hashes such as `#catalog`, `#product/14`, `#cart`, `#checkout`, `#quiz`, `#compare`, `#saved`, `#orders`, `#trace/1`. Traceability applies to bean IDs 1–10, not prepared drinks. GitHub Pages is configured to deploy `main` from `/ (root)`; no build command is needed.

Existing functions include `products`, `image(x, temp, context)`, `home()`, `catalog()`, `setFilter()`, `catalogResults()`, `productPage()`, `drinkPage()`, `matches()`, `quiz()`, `answer()`, `editAnswer()`, `finishEarly()`, `addCart()`, `editCartLine()`, `totals()`, `drawer()`, `checkout()`, `placeOrder()`, `ordersPage()`, `toggleSubscription()`, `tracePage()`, `render()`, `captureFocus()` and `restoreFocus()`.

Existing features: 10 bean products and 15 prepared drinks; category/search/filter/sort; roast/grind and drink customization; favorites; comparison mode; rule-based barista; editable cart; simulated checkout, receipts and order history; subscription pause/resume; sample batch records with 10 QR codes; responsive navigation and reduced-motion-aware animations.

## 3. V9.4 photography and interface changes

- Replaced all 25 collage crops with 33 independently generated illustrative product shots. The eight dual-temperature drinks (11, 12, 14–17, 20, 25) have separate hot and iced photos. These are prototype illustrations, not photographs of real merchandise.
- `assets/images/` contains 1080 × 1080 WebP files for details and trace pages plus 480 × 480 versions for compact uses. Catalog cards use responsive sources. The resolver derives filenames from the product name and appends a temperature for dual-temperature drinks. Keep the filenames in sync when renaming products. There is no external loader or base64 fallback.
- Reviewed against Impeccable, UI UX Pro Max and Frontend Design. Kept the existing palette and made the Barista choices the first interaction. Simplified the introduction, aligned typography with the wordmark, increased brand subtitle size, improved mobile category layout and exposed removable filters. Filtered or recommended serving style carries into customization and cart photos.
- Editing a preference chip preserves subsequent answers in the same product family. Switching families resets dependent answers. Previous still moves through the questions. Merging above 30 items now leaves both original lines intact and shows a warning.
- No application dependencies, build step, service, storage migration or change to Pages settings.

### Product ID mapping

| IDs | Products in order |
|---|---|
| 1–5 | Benguet Arabica; Batangas Barako; Mt. Apo Arabica; Bukidnon Robusta; Sagada Arabica |
| 6–10 | Sultan Kudarat Robusta; Cavite Excelsa; Kalinga Robusta; House Espresso Blend; Davao Honey Arabica |
| 11–15 | Americano; Café Latte; Cappuccino; Spanish Latte; Vanilla Latte |
| 16–20 | Caramel Macchiato; Café Mocha; Cold Brew; Iced Ube Latte; Coconut Latte |
| 21–25 | Espresso; Coffee Frappe; Orange Espresso Tonic; Flat White; Hazelnut Latte |

## 4. P1 — Ongoing regression guidance

The strict V8 assessment was 63/100 (subjective, not the instructor's grade). Target 85+/100 only after retesting. V9 added a compact lighter barista, context-sensitive filters, compare mode, focus restoration, editable cart lines, sticky mobile purchase action, receipts and demo subscription controls. The original V8 issues should not regress.

- Barista: retain hard budget and temperature constraints; do not silently relax them. Allow early results after three answers, editable preference chips and explicit explanations for partial/no matches. Keep compatible preferences when editing a chip. Keep roast separate from drink strength. Recommendation logic is simulated, not actual AI.
- Catalog: compact search/filter/sort toolbar; avoid conflicting bean/drink filters; maintain selected filter visibility; consistent card alignment and reachable compare action.
- Product: sensible defaults, correct variant photos, accurate surcharges and quantity totals, sticky mobile CTA that does not cover navigation/content; preserve keyboard focus and scroll position during edits.
- Cart/checkout: correct cart merging/edit/removal, discount and shipping rules, visible totals, recoverable form validation. Check 30-per-configuration limit and prevent silent quantity loss. Verify confirmation and empty states, receipt details, demo order history and subscription pause/resume. Do not persist actual names, phone numbers, email or delivery addresses.
- Traceability: verify each of the 10 QR codes decodes to the correct deployed bean batch URL. No actual blockchain, farm verification or payments should be claimed.
- Accessibility: keyboard-only navigation, focus restoration, labels, visible focus, contrast, touch targets, dialog close/Escape and focus return, reduced motion, no horizontal overflow. Test the actual browser rather than assuming CSS guarantees compliance.
- Branding: reconcile site and packaging logo; avoid another superficial color-only redesign. Preserve existing subtle motion and remove unnecessary duplication.

## 5. P2 — Maintainability

Refactor the accumulated CSS overrides and monolithic HTML only after preserving behavior. Prefer simple static modules: `css/design-system.css`, `css/components.css`, `css/animations.css`, `js/products.js`, `js/barista.js`, `js/cart.js`, `js/app.js`, `assets/images/`, `assets/icons/`. A framework migration is optional, not a requirement. No build process is preferred; if using Vite, configure the correct base path and GitHub Pages workflow. Design references: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill and https://github.com/anthropics/skills/tree/main/skills/frontend-design.

## 6. Previous V9.4 test evidence

### Completed checks on 13 December 2026

- Baseline from main at 018bb66. Local Chrome screenshots before and after at 390 and 1440 px for home, catalog and Spanish Latte are in the parent working folder (before/after prefix, not published). Checked rendered layouts at 320, 390, 768 and 1440 CSS px with reduced motion. No document overflow observed on the routes sampled.
- GitHub Pages deployed [photos 67b484e](https://github.com/laarne/kapekultura/actions/runs/48997627040) before [storefront 858634a](https://github.com/laarne/kapekultura/actions/runs/48997839474). Compared all 66 public files byte-for-byte with local files using curl. Chrome decoded all 66, opened every product and switched all eight hot/iced pairs at 2×. Reviewed the image set visually. Initial public Chrome run caught a missing default root favicon, resolved by referencing the existing leaf mark at assets/leaf.svg.
- Barista scoring checked in Chrome for 840 complete and 350 three/four-answer combinations. For full answers, 84 had no eligible coffee and 109 had alternatives only. No observed serving/budget conflicts or zero-score personalized matches. Exercised early finish, chip editing, restart and family switch.
- Browser journey from homepage Barista to iced Spanish Latte, Large and oat milk at ₱220 each, two for ₱440 and ₱505 delivered. Tested quantity merge/edit/remove, refusal of a 31-item merge and successful 30-item retry, drawer Escape and focus return, reload persistence, WELCOME5, ₱342 bean subscription, free shipping, required-field rejection then successful simulated checkout, receipt, history and pause/resume. Checked representative form values were absent from localStorage.
- Tested roast-to-iced filter conflict, filtered customization, removable filters, keyboard temperature selection and focus, browser back/forward, saved and compare views, empty states and hash navigation. Decoded ten rendered QR screenshots with jsQR. Each linked to https://laarne.github.io/kapekultura/#trace/N with the corresponding ID 1–10.
- QA utilities ran outside the repository. No physical phone, Safari/Firefox, assistive technology, complete keyboard traversal, full WCAG contrast audit or participant usability study. No numeric UX grade assigned. Remaining work includes checking those environments, reviewing individual packaging details against any future brand guidelines and incremental CSS cleanup. GitHub's managed Pages workflow warned about the Node runtime for upload-artifact. The static app has no Node runtime.

**Previous V9.4 application release** — [faabac7](https://github.com/laarne/kapekultura/actions/runs/48998032922) deployed successfully. Public index.html matched Git blob `57e4a2cc65032803073cc79c0ff32703f25a1bd1`. Repeated public photo, journey, layout and QR checks after the favicon fix. Zero console or HTTP errors recorded in the photo and route sweeps. The following handoff-only commit leaves the application unchanged.


## 7. Academic deliverables

The earlier laboratory guideline review identified five main pages, a prototype link/file, CO1 written explanation (100–150 words), CO3 emerging-technology analysis (150–250 words), and a 5–10 minute demonstration. Check `LIE_LAB2-ACTIVITY.pdf` against the instructor's current requirements before submission. The two written outputs and presentation are not confirmed complete. Explain that AI/barista scoring, traceability, orders and subscriptions are simulated; do not claim production readiness.

**Next agent:** Start with P0 and the latest GitHub source. Implement and test changes, not just a plan. Report exact files changed, test evidence, unresolved limitations, commit and deployment status. Do not declare the blurry-image issue fixed until the actual high-resolution files are served.
