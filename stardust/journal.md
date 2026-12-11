
## Discovery — sitemap index yields 66 HTML pages (2026-12-09)
Track: site-scope. sitemap.xml is a Shopify sitemap index with 6 children (products, pages, collections, blogs, articles, agentic_discovery). 67 URLs total; /agents.md excluded as text/markdown. 66 selected (prep = --all): home, 40 /products/*, 11 /pages/*, 9 /collections/*, /blogs/blog, 4 /blogs/blog/lorem-ipsum* (placeholder articles kept; owner question). Log: stardust/current/_crawl-log.json.

## Per-page-extraction — 66/66 live captures, 0 failures (2026-12-09)
Track: site-scope. crawl.mjs --pages (66) --dynamics, headless, medium wait (2500 ms), concurrency 4, consent auto. Every record: renderedBy playwright, httpStatus 200. Shopify section ids give the template map: product template (40), collection template (9), page template (8, each ending in a shared FAQ section), index (1), page.merch featured-products (1), smartrr subscription pages (2, sectionless), blog (1) + article (4). 11 DUP flags reviewed: collection grids carry no headings so their hashes collide (not real duplicates); careers, faq, good-coffee-companions have empty page bodies and render only the template FAQ section (real near-duplicates; owner question). lorem-ipsum-2 dup of -1 (placeholder copy). A ledger end line went to a stray stardust/current/stardust/status.jsonl (cwd slip) — removed and rewritten at the root.
## Extract (Track A, first page) — home captured on the bounded branch (2026-12-09)
- `crawl.mjs --max 1 --dynamics` → `stardust/first-page/current/` (headless OK, no bot block, 5 data endpoints, hydrated).
- `cap-probe` → shell 2000px (body max-width), 3 modules; written to first-page/current/DESIGN.json.
- Theme CSS (`colors.css` is the 189 KB theme sheet) + 17 inline style blocks saved under first-page/capture/css; measured 39 selectors at 1440 + 360.

## Preserve direction (Track A) — bounded-single spec, empty register (2026-12-09)
- Root PRODUCT.md / DESIGN.md / DESIGN.json synthesized from the page JSON + the lifted tokens (`first-page/capture/tokens.json`), provenance `bounded-single`.
- Register empty: pure replica. Dynamics: 26 draft rows curated to 12 in `stardust/first-page/dynamic-features.md`; commerce (cart, account, Bold/Skio apps) decided-out pending the owner; map key needs the EDS hosts on its referrer list.
- Fonts: Cardo 700, Poppins 400/700 and Work Sans 400 rehosted (open). Maison Regular (licensed) is not rehosted and keeps its name first in the stack. FontColors theme icon glyphs were exported to SVGs in `prototypes/assets/icons` (licence question for the owner).

## Vision-verification — 64 ok, 2 suspect (2026-12-09)
Track: site-scope. 66 thumbnails (thumb.mjs, ≤150 KB); home read directly (brand gestalt: off-white ground, one bright blue, serif display, hand-drawn wolf illustrations, map band), 65 by a subagent. Every page rendered (no consent wall, popup or bot page); header and footer identical on all 66. Suspect: pages-careers (embedded HulkApps form-builder iframe shows "Access denied for crawlers." to the automated browser — form content not captured; needs human capture) and pages-good-coffee-companions (empty body; live state). Empty collections (canal-products, equipment, wholesale) and "No image" tiles are live-site state. Product pages show two gallery variants (single image vs thumbnail rail). Verdicts in _crawl-log.json#visionCheck.

## Brand-surface-extraction — single-hue blue on oat, 13 module candidates (2026-12-09)
Track: site-scope. style-census over 66 pages × 1440/360 (132 measurements; needed stardust/scripts/live-session.mjs copied byte-identical from the diff copy — first run exited 2 without it). Palette: #188ffb primary on #f4f2f1, hover #7cc0fd; type Cardo 700 headings, Maison Regular body (commercial licence), fortescue-bold display (licence unknown), Poppins buttons; scale ad-hoc; radius mode 40px (variant pills) vs area mode 3px; no tokens (customProps empty). Logo is a PNG wordmark (no SVG). cap-probe on 10 archetypes: shell 2000px everywhere; cap register: 1940px home slideshow track. Module catalogue (13 candidates) in DESIGN.json#extensions.modules. Page typing: landing 1, program 40, listing 10, article 4, static 6, form 2, unique 3 — slots written into every page JSON.

## Seed — descriptive PRODUCT.md / DESIGN.md / DESIGN.json written (2026-12-09)
Track: site-scope. stardust/current/PRODUCT.md (impeccable product schema), DESIGN.md (frontmatter tokens + 8 sections; provenance comment after the frontmatter so the YAML stays parseable), DESIGN.json (schemaVersion 2 sidecar with colorMeta, typographyMeta, shadows, pageTypes, modules[] and cap-probe breakpoints).

## Brand-review — current-state review rendered (2026-12-09)
Track: site-scope. stardust/current/brand-review.html in the site's own blue/oat and fonts (local woff2 from assets/fonts): 13 sections, 66 page thumbnails, 7 tension cards (T-scale, T-link-content-free, T-logo-variants, T-color-imbalance #ffb2c5, T-no-tokens, T-embed-dominance, plus agent T-radius-split). Rendered headless: 71 images, 0 broken, 0 page errors, all 4 fonts loaded.

## Recreate (Track A) — home archetype authored from captured content + lifted CSS (2026-12-09)
- `stardust/prototypes/index-proposed.html` + `shared.css` (tokens, fonts, header, side-nav, footer, buttons) + `index-proposed.css` (slideshow, rich text, featured rows, map) + `index-proposed.js` (scroll morph, drawer, slideshow, Maps JS).
- Live quirks mirrored: the empty h2 margin collapse in the hero (h1 gets 20px bottom margin), the cart link that stays in the flow as an empty 10px box at mobile, the ≥2060px section inset.

## Source-fidelity gate (Track A) — home passes at both widths (2026-12-09)
- 1440: 3.05% → 0.84%, Δh 7 → 0. 360: 8.71% → 0.74% → 0.49%, Δh 49 → 8 → 0. content-diff 0 🔴 / 0 nothing-lost (12 accepted: Slick clones, JOINed row links, hidden mobile-title twins, footer h1→h2). Chrome crops ≤ 0.43%. cap-probe PASS at 2560. clip 0.
- chrome-parity inside gate.sh auto-detects the wrong live region (no <header>/<footer> on the source); run with `--region header=.header|.header --region footer=.footer|.footer` — ✓ at both widths.
- Interaction parity: motion-compare 9 parity; Slick's pauseOnHover mirrored after gate-all caught the build on slide 2.

## State-and-report — extract --prep complete, 66/66 live (2026-12-09)
Track: site-scope.
```
extract --prep complete
Inventory:    66 pages crawled (0 prior, 66 new) of 67 sitemap URLs (/agents.md non-HTML)
Provenance:   66/66 live (renderedBy playwright, waitMode medium, waitMs 2500, httpStatus 200 on every page)
Wait summary: 66 resolved at medium (avg 2.5s), 0 fallback
Page types:   landing 1 · program 40 · listing 10 · article 4 · static 6 · form 2 · unique 3 (LLM-inferred)
Archetypes:   landing / · program /products/kercha · listing /collections/coffee (+ blog sub-template /blogs/blog) · article /blogs/blog/lorem-ipsum-1 · static /pages/about-us · form /pages/wholesale · unique /pages/merch, /pages/subscribe, /pages/subscriptions-1
Module candidates: 13 (site-header 66, site-footer 66, product-card 46, product-detail 40, product-recommendations 40, collection-grid 9, faq-accordion 8, page-body 5, blog-post 5, featured-product-row 2, embed-form 2, hero-slideshow 1, map-band 1)
Chrome:       1 header variant, 1 footer variant on 66/66; header static (not sticky), 24px App Store strip on top; header-contract at stardust/current/chrome/header-contract.json (1440: 13 controls, 3 states; 390: 3 controls, 0 states — hamburger drawer and side-cart not detected as controls; finding for the build's header parity)
Caps:         shell 2000px on all 10 archetypes (probe 2560); module caps 850–1100 / 400px; register: 1940px home slideshow track
Capture gaps: none (no locale root); collections/all and /shop page 2 not captured (query variants)
```
Header-contract written under stardust/current/chrome/ (not stardust/chrome/) to stay inside this track's paths.

## Detect — 44 dynamic findings over 14 probed URLs (2026-12-09)
Track: site-scope. dynamics-detect on the 10 archetypes plus /products/companion-blend-subscription, /products/little-wolf-online-gift-card, /pages/careers and /search?q=kercha; reach folded from the crawl. 44 findings: A 12 (Bold, Skio API, delivery timer, Quiz Kit API, Shopify analytics/collect endpoints, HubSpot metrics), F 5 (newsletter, two /cart/add shapes, blog comments, HubSpot), S 2 (header search → /search; browsing_context_suggestions.json), T 17 (GTM, GA/Ads, Meta pixel, Klaviyo, Mailchimp/Intuit, POWR, HulkApps, HubSpot, Quiz Kit CDN), V 2 (Google Map, runtime iframe), X 6 (Shopify commerce, cart, account), I18N 1 (us only). Search probes recorded on the source: "kercha" → 1 result (Kercha); "mug" → 10 results (top: Winter Little Wolf Mug 8oz, Signature Drinks Sticker Sheet, Little Wolf Candle) — in _dynamics.json#searchProbes. Crawl reach reported 0 search-form pages because the header form sits in a hidden overlay; it is on 66/66 in the DOM.

## Classify — 46 draft rows; 4 first-party paths host-bound on the EDS target (2026-12-09)
Track: site-scope. dynamics-plan --target-origin https://main--littlewolf--sanyasandal.aem.page --chrome stardust/current/chrome/header-contract.json → 46 rows (self 5, owner batch 35). Host-bound (404 on target): /api/collect, /.well-known/shopify/fec/produce, /api/event/collect (Shopify analytics/web-pixel collectors) and /browsing_context_suggestions.json (Shopify localization suggestions). vendors.json has no rows for Bold, Skio, Klaviyo, Mailchimp-for-Shopify (chimpstatic, mcjs.prd.a.intuit.com), POWR, HulkApps, Quiz Kit, delivery-timer, shop.app — 15 hosts stayed "unknown third-party host"; classified by hand in the curated inventory (finding: grow vendors.json with product-name rows; not done here — script change waits).

## Triage — 27 curated features, every row dispositioned, 7-item decision batch (2026-12-09)
Track: site-scope. The 46 draft rows were merged into 27 features in stardust/dynamic-features.md: rebuild-native 8, data-fed 3, index-backed 4, embed-passthrough 4, static-snapshot 8, decided-out 0 (no owner statements; 5 proposed). 11 rows are self (header chrome, accordions, carousel, variant UI, countdown, search + /search, collection grids, recommendations, blog listing, map embed, settings). The owner batch is D1 commerce backend/domain (Shopify headless via Storefront Cart API + hosted checkout), D2 subscription vendors (Skio, Bold, Smartrr, Quiz Kit all loaded), D3 forms intake (newsletter list, HubSpot ids, careers human capture, possibly regulated-pii), D4 countdown rule, D5 placeholder/empty content, D6 tags/analytics/maps key, D7 index config. Conflict recorded: dynamics rule 8 says author helix-query.yaml, but AGENTS.md retires it in favour of tools.aem.live config. The plan routes the index through D7. Plan: stardust/dynamic-features-plan.md (Phase 0 static degradations, Phase 1 self set, Phase 2 owner-gated, parity checks incl. search probes).

## Reconcile first page — Track B spec promoted, 7 checks recorded (2026-12-09)
- Root PRODUCT.md / DESIGN.md / DESIGN.json now the verbatim `current/` promotion; direction.md rewritten with the 66-page roster.
- `stardust/reconcile-first-page.md`: 6 confirmed, 1 corrected (dynamics interim tiers aligned), side-cart drawer deferred to the commerce decision.
- `index` advanced to approved (hands-off) with the gated prototype.

## Handoff (Track A) — home content in DA and previewed; code push blocked (2026-12-09)
- DA token captured from a signed-in da.live session (stardust/.work/da-token.txt, gitignored, ~24 h).
- 7 editorial images → `media/home/` (ledger stardust/deploy/media-ledger.json). localize-links --check PASS, davids-model-lint 0 🔴 (map 🟡 D1 justified in eds-conversion-log.md), sanitise done.
- /index, /nav, /footer PUT + previewed on main--littlewolf--sanyasandal.aem.page (not published): 200, one h1, 6 img, 0 about:error, icons resolved.
- Code commit edb7001 is on local main + replica-home; `git push origin main` is refused (403 for the active GitHub account ssandal_adobe). The published-origin gate waits for the push.

## Recreate (site scope) — 9 more archetypes authored after the fan-out stalled (2026-12-09)
- Four background agents stalled at the authoring step (stream watchdog, twice); their captures were kept and the archetypes were recreated in the main session, one at a time.
- Shared layers: `shared.css`/`shared.js` (chrome, now with the active-nav rule and two licensed-font substitutes: Maison Regular → Work Sans size-adjust 93.78 %, fortescue-bold → Cardo 700 size-adjust 107.06 %, both measured on live), `page-modules.css` (page body + FAQ), `collections-coffee-proposed.css` (product-card), `index-proposed.css` (featured rows, reused by merch as a variant).
- Live drift found and followed: /collections/coffee lists 13 products today vs 16 at the crawl; product recommendations are randomized per load.

## Source-fidelity gate (site scope) — all 10 archetypes pass at 1440 and 360 (2026-12-09)
| archetype | 1440 | 360 | notes |
|---|---|---|---|
| index (home) | 0.83 % Δ0 | 0.49 % Δ0 | re-confirmed after foundation changes |
| collections-coffee | 0.19 % Δ1 | 0.86 % Δ0 | rebuilt from the live listing |
| blogs-blog | 2.07 % Δ0 | 4.72 % Δ0 | Maison substitute glyphs |
| blogs-blog-lorem-ipsum-1 | 1.10 % Δ4 | 3.07 % Δ5 | |
| pages-about-us | 1.25 % | 3.44 % | Δ in footer/FAQ bands only — R-02 |
| pages-wholesale | 0.74 % Δ0 | 2.08 % Δ0 | HubSpot embed passthrough |
| products-kercha | 0.76 % Δ1 | 2.55 % Δ1 | rail masked (randomized); unmasked 14.2 % / 9.2 % |
| pages-merch | 0.07 % Δ0 | 0.02 % Δ0 | featured variant |
| pages-subscribe | 1.29 % | 3.75 % | Δ in footer band only — R-03 |
| pages-subscriptions-1 | 0.06 % Δ0 | 0.17 % Δ0 | Quiz Kit landing static |
- content-diff 0 🔴 / 0 nothing-lost on every page (47 accepted entries, each with its reason); clip 0; cap-probe PASS on all 10.

## Handoff (site scope) — EDS blocks + 66 documents in DA, previewed; code push still pending (2026-12-09)
- Fresh live capture for commerce: 37 products via /products/<h>.js (3 removed products → redirects), 9 collections (+ page 2 of all/shop), product buy-box variance probed (Skio on 10, 8 unavailable, compare-at 1, 3 multi-axis).
- Blocks: product, product-cards, accordion (+ scripts/accordion.js), posts, split-hero, subscription-options, embed, table, columns two-column, featured merch; widgets hubspot-form, share, comment-form; section styles page-body/blog-header/article/related/collection.
- Encoders: stardust/scripts/gen/{common,rte,gen_pages,gen_commerce,gen_misc}.py → content/**. 102 images uploaded to DA media (0 failed); 66 documents PUT + previewed (0 failed).
- Harness parity vs the gated prototypes: about, merch, blog index, coffee, all, subscribe (1440), Kercha (1440) exact; wholesale +18, article +10 — the published-origin gate decides once the code is on GitHub.

## Handoff (site scope) — published-origin gates, rounds 1–4 (2026-12-11)
- Code pushed (`sanyasandal` account at the user's request); Code Sync verified per push (responses are gzip — check with `curl --compressed`).
- Home on the preview origin: 0.22 % / 1.40 %, Δh 0/1, content 0 🔴 / 0 nothing-lost, chrome crops ≤ 0.47 %. Content root: `main` carries the source's `layout` class (one `--main ".layout"` scopes both sides).
- gate-all sidecars: `presence.json` (live roots `#MainContent > .layout`, product pages `.content.product,.product-related-products` because the theme nests the footer in `.layout` there; variable regions: Slick clones, Skio picker, gallery thumbnails), `masks.json` (randomized recommendation rail per product, live and EDS rows).
- Fixes from the gates: Slick-convention dots; HubSpot form hosted in /widgets/hubspot-frame.html (the page's Trusted Types policy blocks HubSpot's document.write); embed iframes resize to the app's posted height (HulkApps); product image galleries (10 products), sold-out pills (struck-through authoring), countdown to Tuesday 00:00 America/New_York (live target re-derived), inline countdown prefix; blank paragraphs kept as zero-width-space paragraphs (the pipeline drops `&nbsp;` ones); bare `<br>` runs folded into paragraphs; page-body h3/list/table metrics; contact multi-column illustration; article comments + self-linked titles; featured rows as two links (image + copy, as the source); blog index titles (encoder regex).
- Round 3: 48/63 PASS at 1440, 45/63 at 360 (pixel failures 0 at 1440).
- Redirects sheet published to preview: the 3 removed products → /collections/coffee (301 verified).

## Handoff (site scope) — all pages delivered and published (2026-12-11)
- Final published-origin gate: 1440 → 63/63 PASS (full round 61/63; contact and privacy re-gated after the `<picture>`-aware selector and table-specificity fixes). 360 → 62/63 PASS, `pages-subscribe` held by the documented R-03 override (overrides.json beside the number).
- Gate-run lessons: the preview origin rate-limits (HTTP 429) — keep `--eds-concurrency ≤ 2`; `--skip-existing` reuses the morning's live captures, so pages with time-varying content (the countdown) need `--recapture-origin`; delivered images are `<p><picture><img>` — never write `p:has(> img)`; the pipeline drops whitespace-only paragraphs and leading `<br>` (anchor them with a zero-width space).
- Published: 66 documents (pages, nav, footer, /fragments/faq) + redirects.json on main--littlewolf--sanyasandal.aem.live.
