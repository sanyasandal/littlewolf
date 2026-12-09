<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-09T10:12:46.160Z · input stardust/current/_dynamics.json (14 pages, 46 findings) · target probe https://main--littlewolf--sanyasandal.aem.page -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-ro-boldapps-net | A | unknown third-party host ro.boldapps.net | 14/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-shop-app | A | unknown third-party host shop.app | 14/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-api-skio-com | A | unknown third-party host api.skio.com | 14/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-deliverytimer-herokuapp-com | A | unknown third-party host deliverytimer.herokuapp.com | 14/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-first-party-api-post-api-collect | A | first-party API POST /api/collect | 14/14 (reach 66/66) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 6 | a-cms-app-settings-object-shopify | A | CMS / app settings object Shopify | 14/14 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 7 | a-unknown-third-party-host-chimpstatic-com | A | unknown third-party host chimpstatic.com | 13/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-first-party-api-post-well-known-shopify-fec-produce | A | first-party API POST /.well-known/shopify/fec/produce | 7/14 (reach 11/66) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 9 | a-first-party-api-post-api-event-collect | A | first-party API POST /api/event/collect | 1/14 | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 10 | a-unknown-third-party-host-metrics-fe-na1-hubspot-com | A | unknown third-party host metrics-fe-na1.hubspot.com | 1/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 11 | a-unknown-third-party-host-exceptions-hubspot-com | A | unknown third-party host exceptions.hubspot.com | 1/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 12 | a-unknown-third-party-host-api-quizkitapp-com | A | unknown third-party host api.quizkitapp.com | 1/14 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 13 | f-form-newsletterfooter-origin-contact-1-fields | F | form "newsletterFooter" → origin /contact (1 fields) | 14/14 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 14 | f-form-ref-node-origin-cart-add-4-fields | F | form "ref: <Node>" → origin /cart/add (4 fields) | 2/14 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 15 | f-form-ref-node-origin-cart-add-9-fields | F | form "ref: <Node>" → origin /cart/add (9 fields) | 1/14 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 16 | f-form-comment-form-origin-blogs-blog-lorem-ipsum-1-comments | F | form "comment_form" → origin /blogs/blog/lorem-ipsum-1/comments (3 fields) | 1/14 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 17 | f-form-backend-hubspot-forms | F | form backend: HubSpot forms | 1/14 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 18 | i18n-locale-variants-us | I18N | locale variants us | 14/14 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 19 | s-first-party-data-file-get-browsing-context-suggestions-jso | S | first-party data file GET /browsing_context_suggestions.json | 14/14 (reach 55/66) | data-fed | widget | self | pending | search-index-backed | replace the hosted search service? | **dead on target (404)** |
| 20 | s-site-search-form-search | S | site search form → /search | 14/14 (reach 0/66) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 21 | t-unknown-third-party-host-static-klaviyo-com | T | unknown third-party host static.klaviyo.com | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | t-unknown-third-party-host-static-tracking-klaviyo-com | T | unknown third-party host static-tracking.klaviyo.com | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 23 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 24 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 26 | t-unknown-third-party-host-mcjs-prd-a-intuit-com | T | unknown third-party host mcjs.prd.a.intuit.com | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 27 | t-unknown-third-party-host-pc-quiz-s3-us-east-2-amazonaws-co | T | unknown third-party host pc-quiz.s3.us-east-2.amazonaws.com | 14/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 28 | t-unknown-third-party-host-www-powr-io | T | unknown third-party host www.powr.io | 7/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 29 | t-unknown-third-party-host-formbuilder-hulkapps-com | T | unknown third-party host formbuilder.hulkapps.com | 3/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-unknown-third-party-host-mapsresources-pa-googleapis-com | T | unknown third-party host mapsresources-pa.googleapis.com | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-app-hubspot-com | T | unknown third-party host app.hubspot.com | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-unknown-third-party-host-static-hsappstatic-net | T | unknown third-party host static.hsappstatic.net | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-unknown-third-party-host-api-hubspot-com | T | unknown third-party host api.hubspot.com | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-third-party-mount-div-data-hs-forms-root-tag-manager-injec | T | third-party mount <div data-hs-forms-root> (tag-manager-injected widget) | 1/14 | embed-passthrough | embed | needs-credential | pending | embed-passthrough | vendor account ids stay the owner's |  |
| 35 | t-unknown-third-party-host-d38jc50suw8dg3-cloudfront-net | T | unknown third-party host d38jc50suw8dg3.cloudfront.net | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-unknown-third-party-host-d33x1o3gj9io8i-cloudfront-net | T | unknown third-party host d33x1o3gj9io8i.cloudfront.net | 1/14 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 2/14 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 38 | v-maps-embedded-map-service | V | maps: embedded map service | 1/14 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 39 | x-commerce-platform | X | commerce: platform | 14/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 40 | x-sign-in-account-links | X | sign-in / account links | 14/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 41 | x-commerce-signals-cart-true-prices-0 | X | commerce signals (cart: true, prices: 0) | 10/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 42 | x-commerce-signals-cart-true-prices-1 | X | commerce signals (cart: true, prices: 1) | 2/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 43 | x-commerce-signals-cart-true-prices-9 | X | commerce signals (cart: true, prices: 9) | 1/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 44 | x-commerce-signals-cart-true-prices-16 | X | commerce signals (cart: true, prices: 16) | 1/14 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 45 | chrome-account | X | header account: Sign in (chrome only) | 1/1 | rebuild-native | widget | needs-backend | pending | chrome-interaction | sign-in on the new host (the menu ships per the contract either way) |  |
| 46 | chrome-search | S | header search: Search (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 5 row(s) — read-settings, search-index-backed, media-as-url.
- **One owner decision batch:** 35 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production endpoint; interim capture ships now · production backend (vendor form id + field mapping) · scope of the locale trees · which tags run on the new host; property ids.
- **Already delivered by the capture pipeline:** 0 row(s) — no work.
- **Host-bound on the target:** 4 of 4 probed API paths — the off-origin data work.

## Phases

- **tags** — 15
- **detect** — 9
- **register** — 6
- **forms** — 5
- **off-origin data** — 3
- **search** — 2
- **embeds** — 2
- **interactive** — 2
- **locale wave** — 1
- **media** — 1
