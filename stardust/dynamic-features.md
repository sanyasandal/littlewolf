<!-- stardust:provenance
writtenBy: stardust:dynamics (Phases 1–3, curated)
writtenAt: 2026-12-09
track: site-scope
readArtifacts: stardust/current/_dynamics.json (14 probed URLs), stardust/current/_crawl-log.json#dynamicSurface (66 pages), stardust/dynamics/dynamic-features.generated-plan.json (46 draft rows), stardust/current/chrome/header-contract.json
target: https://main--littlewolf--sanyasandal.aem.page (content source: DA)
-->
# Dynamic features — littlewolf.coffee

Source: Shopify storefront (66 pages). Target: AEM Edge Delivery, https://main--littlewolf--sanyasandal.aem.page.
Every row below has a disposition. Nothing is implemented yet. Only `self` rows can ship without the owner. Every other row is in the § Decision batch.
The 46 draft rows were merged into 27 features: duplicate commerce signals, per-host tag rows and the HubSpot host rows were folded together. No noise row was dropped silently; each one is folded into the row named in its evidence column.

## Listings contract

There are three listing surfaces, all fed from the query index (`/query-index.json`) over the migrated pages:

| content type | `<meta name>` fields each page must emit | read by |
|---|---|---|
| product (`/products/*`, 40) | `title`, `description`, `image`, `price` (display string, e.g. "From $20.00"), `compare-at-price`, `availability` (`available`/`unavailable`), `collections` (comma list of collection handles: coffee, merch, subscriptions, gift-subscription, shop, all, equipment, wholesale, canal-products), `tag` (e.g. `New`), `vendor`, `product-type` | collection grids (9 pages), product-recommendations rail (40), search results |
| article (`/blogs/blog/*`, 4) | `title`, `description` (excerpt), `image`, `publication-date`, `author` | blog index (`/blogs/blog`), search |
| page (`/pages/*`, `/`) | `title`, `description`, `image` | search only |

Index config: AGENTS.md says `helix-query.yaml` is retired and index configuration lives at tools.aem.live. The dynamics skill's rule 8 ("author `helix-query.yaml`") does not apply to this project. The index definition has to be set through the configuration service (owner decision D7).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | commerce-cart-checkout | Shopify cart and checkout: side-cart drawer, `/cart`, `/cart/add` POST, Shop Pay / shop.app accelerated checkout | X | 66/66 (cart link + drawer), 40 (`/cart/add`) | data-fed | runtime + widget (cart drawer) | needs-credential, needs-business-decision | pending | off-origin-data | D1. Interim: "Add to cart" goes to a Shopify cart permalink on the Shopify-hosted domain | draft rows 38, 40–43 (commerce signals); `form → /cart/add` (rows 13, 14); host shop.app (row 1) |
| 2 | product-buy-box | Variant pills (size / colour / style / value / region) update price, availability and the selected variant id; Add to cart / Unavailable | X + client | 40/40 | rebuild-native | block (product-detail) | self (switching UI, from snapshotted variant data); add-to-cart follows D1 | pending | client-compute | D1 for the add action | 18 distinct `/cart/add` field signatures across 40 products (`stardust/current/pages/products-*.json#slots.variant-options`) |
| 3 | product-data-freshness | Prices, compare-at prices, availability ("Unavailable" on 8 products), "New" tags | A | 40 products + 6 populated collections | static-snapshot | content | needs-business-decision | pending | off-origin-data | D1. Reason: values are baked from the 2026-12-09 capture. Unfreeze when live Storefront API reads (or a scheduled resync) are approved | `slots.price`, `slots.compare-at-price`, card-grid prices |
| 4 | subscriptions-skio | Skio plan picker on product pages (one-time vs subscribe, selling plans), `api.skio.com`, subscriber portal at `/account` | X + A | 40/40 (picker), 66/66 (script) | data-fed | widget | needs-backend, needs-business-decision | pending | off-origin-data | D2 (selling plans go into the D1 cart through Storefront `sellingPlanGroups`) | `.type_skio-plan-picker` on 40/40; host `cdn.skio.com`, `api.skio.com` (draft row 2) |
| 5 | subscriptions-bold-legacy | Bold Recurring Orders `ro.js` loaded on every page; no visible Bold UI observed | A | 66/66 (script only) | static-snapshot | none | needs-business-decision | pending | inspect | D2. Reason: undecided, revisit at rollout. Proposed decided-out if the owner confirms it is a legacy leftover | host `ro.boldapps.net` (draft row 0); theme CSS `bold.css`, `bold-custom.css` |
| 6 | subscriptions-smartrr-builder | Smartrr "Subscription Options" builder (type → frequency → size → coffee match) on `/pages/subscribe` | A + F | 1/66 | static-snapshot | content | needs-business-decision | pending | client-rendered-page | D2. Interim: the settled DOM ships as content, and its CTA links to the Shopify-hosted builder | `shopify-section-smartrr-custom-subscription`; `pages-subscribe.json#slots` |
| 7 | subscriptions-quiz-kit | Quiz Kit subscription quiz on `/pages/subscriptions-1` ("Get started"); `api.quizkitapp.com`, two CloudFront CDNs, `pc-quiz.s3` script on every page | A + T | 1/66 (UI), 66/66 (script) | embed-passthrough | embed | needs-business-decision | pending | embed-passthrough | D2. The vendor must confirm it runs on a non-Shopify domain. If it cannot, static-snapshot plus a link-out | hosts `api.quizkitapp.com`, `d38jc50suw8dg3.cloudfront.net`, `d33x1o3gj9io8i.cloudfront.net`, `pc-quiz.s3.us-east-2.amazonaws.com` (draft rows 11, 26, 34, 35) |
| 8 | gift-card | Online gift card product (denomination pills, `value` radios), issued by Shopify at checkout | X | 1/66 | data-fed | block (product-detail) | needs-backend | pending | off-origin-data | D1 | `/products/little-wolf-online-gift-card` (`value` radios) |
| 9 | customer-accounts | "Sign in" (`/a/account/login`) in the header and side-nav; the Skio portal is reached through the account | X | 66/66 | rebuild-native | widget (header account entry) | needs-business-decision | pending | chrome-interaction | D1. The link to Shopify customer accounts is kept; no account UI is rebuilt | draft rows 39, 44; header-contract control `Sign in` |
| 10 | site-search | Header search overlay posting `GET /search?q=` (`options[prefix]=last`); results render as product cards | S | 66/66 in the DOM (crawl reach says 0 because the overlay is hidden) | index-backed | widget + `/search` page | self | pending | search-index-backed | none (index config goes through D7). Corpus = migrated pages | Probes on the source: "kercha" → 1 result (Kercha); "mug" → 10 results (Winter Little Wolf Mug 8oz, Signature Drinks Sticker Sheet, Little Wolf Candle). `_dynamics.json#searchProbes`; draft rows 19, 45 |
| 11 | collection-listings | 9 collection grids (4-up product cards; `/collections/all` and `/shop` paginate at 24) | L | 9/66 | index-backed | block (collection-grid) | self | pending | listings | D5 for the 3 empty collections (canal-products, equipment, wholesale) | `collections-*.json#slots.card-grid` |
| 12 | product-recommendations | "You may also like" rail (4 cards, loaded by Shopify recommendations) | L + CR | 40/40 | index-backed | block | self | pending | listings | none. Interim: the captured 4 cards per product, as static-snapshot | `slots.recommendations` on 40/40 |
| 13 | blog-listing | Blog index and 4 articles with prev/next links | L | 5/66 | index-backed | block | self | pending | listings | D5: the content is 2016 lorem-ipsum placeholders | `blogs-blog.json#slots.card-grid` |
| 14 | blog-comments | Article comment list and comment form (`/blogs/blog/*/comments` POST) | F | 4/66 | static-snapshot | content | needs-business-decision | pending | forms | D5. Reason: undecided, revisit at rollout. Proposed decided-out together with the placeholder blog | draft row 15 |
| 15 | newsletter-signup | Footer "Sign up to our mailing list": Shopify customer form (`contact[email]`, `contact[tags]`); Klaviyo and Mailchimp-for-Shopify scripts also present | F | 66/66 | rebuild-native | widget (footer form) | needs-backend | pending | forms | D3. Interim: local capture showing an explicit "no backend connected" message. DA has no sheet intake | draft row 12; hosts `static.klaviyo.com`, `chimpstatic.com`, `mcjs.prd.a.intuit.com` |
| 16 | wholesale-inquiry-form | HubSpot embedded form on `/pages/wholesale` (`hbspt-form-e4c0ca52-09f8-4d45-8bc1-8928c42c1a34`) | F + T | 1/66 | embed-passthrough | embed | needs-credential | pending | embed-passthrough | D3: portal id plus form id, and whether HubSpot's domain allowlist covers the new host | draft rows 9, 10, 16, 30–33, 36 (HubSpot hosts, mount div, runtime iframe) |
| 17 | careers-application-form | HulkApps form-builder iframe on `/pages/careers` (Shopify app proxy `/apps/hulkforms`). The iframe shows "Access denied for crawlers." to the automated browser, so its fields were not captured. Flag: possibly regulated-pii (job applications usually carry CV uploads) | F | 1/66 | rebuild-native | block | needs-human-capture, needs-business-decision | pending | forms | D3. The UI is rebuilt with submission blocked until a human captures the form and the owner names a secured intake. Alternative: link out to the Shopify-hosted page | `.pxFormGenerator#aKKXG3lfGAufheVWhW_C0g`; host `formbuilder.hulkapps.com` (draft row 28) |
| 18 | delivery-countdown | Blue banner "Order now to have your order roasted and shipped in N days, h, m, s" (delivery-timer app) | M (client compute) | 28/40 products visible; script on 58/66 | rebuild-native | runtime | self (with assumption) | pending | client-compute | D4: confirm the rule. Assumed: the next roast day of Mon/Tue/Wed, 6 am cut-off (FAQ copy). Hidden when sold out | host `deliverytimer.herokuapp.com` (draft row 3); `#delivery_timer_wrapper1` |
| 19 | header-chrome | Hamburger side-nav drawer (nav, social, App Store link), nav row with active underline, search overlay, side-cart drawer, 24 px App Store strip; static header (not sticky) | M (chrome only) | 66/66 | rebuild-native | runtime (header block) | self | pending | chrome-interaction | none. Finding: chrome-explore recorded 13 controls / 3 states at 1440 and 3 / 0 at 390, and did not register the hamburger or the cart drawer. Their behaviour must be checked by hand against the source | `stardust/current/chrome/header-contract.json` |
| 20 | accordions | `<details>` accordions: the FAQ section (8 pages) and the product Farm Info / Shipping and Fulfilment tabs (40) | M | 48/66 | rebuild-native | block | self | pending | none | none | `.content.faq details`; `.type_collapsible_tab details` |
| 21 | hero-slideshow | Home slick carousel: 3 slides, arrows, dots, autoplay | M | 1/66 | rebuild-native | block | self | pending | none | none | `index.json#slots.hero-slides` |
| 22 | map-embed | Home map band (Google Maps JS API with a white info card) | V | 1/66 | embed-passthrough | embed | self | pending | media-as-url | none if a keyless Maps embed URL is used. Keeping the JS API needs the owner's key (D6) | draft rows 29, 37; host `maps.googleapis.com` |
| 23 | martech-tags | GTM, Google Analytics / Ads, Meta pixel, Klaviyo onsite, Mailchimp for Shopify, Shopify web pixels | T | 66/66 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | D6: scaffolded and disabled until the owner enables it (martech is opt-in) | draft rows 20–25 |
| 24 | powr-loader | POWR app loader (`powr.js`, `powrIframeLoader`) on every page; no visible widget found | T | 66/66 (script only) | static-snapshot | none | needs-business-decision | pending | inspect | D6. Reason: undecided, revisit at rollout. Proposed decided-out if unused | draft row 27 |
| 25 | shopify-analytics-collectors | `POST /api/collect`, `/.well-known/shopify/fec/produce`, `/api/event/collect` (Shopify analytics) | A | 66/66 · 11/66 · probed pages | static-snapshot | none | needs-business-decision | pending | decided-out (proposed) | D6. Reason: undecided. Host-bound (404 on the target). Proposed decided-out because Shopify-origin analytics cannot run on EDS | draft rows 4, 7, 8 (hostBound: dead on target) |
| 26 | shopify-localization | `GET /browsing_context_suggestions.json` (country/locale suggestion); single locale en-US, no hreflang | I18N + A | 55/66 | static-snapshot | none | needs-business-decision | pending | locale-tree | D6. Reason: undecided. Host-bound. Proposed decided-out because there is one market (us) | draft rows 17, 18 |
| 27 | shopify-settings | `window.Shopify` settings (`formatMoney`, `trackingConsent`, `ce_forms`) | A | 66/66 | static-snapshot | content | self | pending | read-settings | none. The money format is already baked into the captured prices | draft row 5 |

Disposition summary: rebuild-native 8 (#2, 9, 15, 17–21), data-fed 3 (#1, 4, 8), index-backed 4 (#10–13), embed-passthrough 4 (#7, 16, 22, 23), static-snapshot 8 (#3, 5, 6, 14, 24–27), client-only 0, decided-out 0.
Reproducibility: self 11 (#2 UI, 10–13, 18–22, 27), everything else goes to the decision batch.

## Decision batch

This goes to the owner as one message. Nothing in it blocks the static migration.

**D1 — Commerce backend and domain (business decision + credential).** Should Shopify stay as a headless commerce backend behind EDS? That means a Storefront API public access token, the Cart API (side-cart and add-to-cart), and checkout handed off to Shopify-hosted checkout. Which domain serves checkout and customer accounts once littlewolf.coffee points at EDS (for example `shop.littlewolf.coffee` or the myshopify domain)? Should prices and availability be read live or resynced on a schedule? Rows 1, 2 (add), 3, 8, 9. Interim: static product pages with a Shopify cart-permalink "Add to cart".

**D2 — Subscriptions stack (business decision).** Four subscription vendors are loaded: Skio (picker on every product), Bold Recurring Orders (script only), Smartrr (`/pages/subscribe` builder) and Quiz Kit (`/pages/subscriptions-1`). Which are live? Does each one support a headless or non-Shopify domain? Rows 4–7.

**D3 — Forms and intake (backend + credential + human capture).** Which list gets newsletter sign-ups: Klaviyo, Mailchimp or Shopify customers? Through what endpoint (row 15)? What are the HubSpot portal and form ids, and does the domain allowlist cover the new host (row 16)? Someone needs to capture the careers application form by hand and name a secured intake, because it may contain regulated personal data (row 17).

**D4 — Countdown rule (confirmation).** Confirm the roast/ship schedule and the cut-off behind the delivery countdown (row 18).

**D5 — Content scope (business decision).** Should the lorem-ipsum blog and its comments be published or dropped? What should happen to the three empty collections (canal-products, equipment, wholesale)? Rows 11, 13, 14.

**D6 — Tags, analytics, consent (business decision).** Do we keep GTM, GA/Ads, the Meta pixel, Klaviyo onsite and Mailchimp? Is POWR used? What replaces Shopify analytics? Do we keep the Maps JS API key, or switch to the keyless embed? Rows 22–26.

**D7 — Query-index configuration (credential).** The index definition for listings and search goes through the configuration service at tools.aem.live (AGENTS.md: `helix-query.yaml` retired). This needs an admin token for the `sanyasandal/littlewolf` site config (rows 10–13).

Credentials needed: Shopify Storefront API token (D1), Skio API or headless setup (D2), HubSpot portal/form ids (D3), a Google Maps key if the JS API is kept (D6), and a tools.aem.live config/admin token (D7).

## Register (decided-out)

Empty. The owner has not stated anything yet, so no row is decided-out. Proposed decided-out, pending the owner's statement: #5 Bold legacy script, #14 blog comments, #24 POWR loader, #25 Shopify analytics collectors, #26 Shopify localization suggestions.

| feature | reason | production statement |
|---|---|---|

## Corrections (RECONCILE first page, 2026-12-09)
- #15 newsletter-signup — interim tier as built: the footer block renders the Shopify customer form and posts it to `https://little-wolf-coffee-roasters.myshopify.com/contact#newsletterFooter` (same fields as the source: `form_type=customer`, `contact[tags]=newsletter`).
- #19 header-chrome — the header is not static: past the 24px strip the theme shows a fixed compact bar (`.scrolled`, then `.solid` 50px later; observed by motion-observe). Built in `blocks/header`.
- #22 map-embed — interim tier as built: Maps JS API with the site key + cloud mapId `1814adab743a69f2` (zoom 15, geocoded marker), which keeps the custom map style. Needs `*.aem.page`, `*.aem.live` and the production host on the key's HTTP-referrer list (D6); the keyless embed is the fallback (loses the style).
- #1/#9/#10 — the header's sign-in, search and cart links point at the Shopify storefront host (`little-wolf-coffee-roasters.myshopify.com`) until D1 is decided.
