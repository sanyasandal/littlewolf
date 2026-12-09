<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-09T09:46:29.379Z · input stardust/first-page/current/_dynamics.json (1 pages, 26 findings) · target probe https://main--littlewolf--sanyasandal.aem.page -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-ro-boldapps-net | A | unknown third-party host ro.boldapps.net | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-shop-app | A | unknown third-party host shop.app | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-deliverytimer-herokuapp-com | A | unknown third-party host deliverytimer.herokuapp.com | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-api-skio-com | A | unknown third-party host api.skio.com | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-chimpstatic-com | A | unknown third-party host chimpstatic.com | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-first-party-api-post-api-collect | A | first-party API POST /api/collect | 1/1 (reach 1/1) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 7 | a-cms-app-settings-object-shopify | A | CMS / app settings object Shopify | 1/1 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 8 | f-form-newsletterfooter-origin-contact-1-fields | F | form "newsletterFooter" → origin /contact (1 fields) | 1/1 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 9 | i18n-locale-variants-us | I18N | locale variants us | 1/1 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 10 | s-first-party-data-file-get-browsing-context-suggestions-jso | S | first-party data file GET /browsing_context_suggestions.json | 1/1 (reach 1/1) | data-fed | widget | self | pending | search-index-backed | replace the hosted search service? | **dead on target (404)** |
| 11 | s-site-search-form-search | S | site search form → /search | 1/1 (reach 0/1) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 12 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 13 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 14 | t-unknown-third-party-host-static-klaviyo-com | T | unknown third-party host static.klaviyo.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 15 | t-unknown-third-party-host-static-tracking-klaviyo-com | T | unknown third-party host static-tracking.klaviyo.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-unknown-third-party-host-www-powr-io | T | unknown third-party host www.powr.io | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | t-unknown-third-party-host-formbuilder-hulkapps-com | T | unknown third-party host formbuilder.hulkapps.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 19 | t-unknown-third-party-host-mcjs-prd-a-intuit-com | T | unknown third-party host mcjs.prd.a.intuit.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | t-unknown-third-party-host-mapsresources-pa-googleapis-com | T | unknown third-party host mapsresources-pa.googleapis.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 21 | t-unknown-third-party-host-pc-quiz-s3-us-east-2-amazonaws-co | T | unknown third-party host pc-quiz.s3.us-east-2.amazonaws.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | v-maps-embedded-map-service | V | maps: embedded map service | 1/1 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 23 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 1/1 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 24 | x-commerce-platform | X | commerce: platform | 1/1 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 25 | x-sign-in-account-links | X | sign-in / account links | 1/1 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 26 | x-commerce-signals-cart-true-prices-0 | X | commerce signals (cart: true, prices: 0) | 1/1 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 4 row(s) — read-settings, search-index-backed, media-as-url.
- **One owner decision batch:** 19 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production endpoint; interim capture ships now · scope of the locale trees · which tags run on the new host; property ids · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 0 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.

## Phases

- **tags** — 10
- **detect** — 6
- **register** — 3
- **search** — 2
- **off-origin data** — 1
- **forms** — 1
- **locale wave** — 1
- **media** — 1
- **embeds** — 1
