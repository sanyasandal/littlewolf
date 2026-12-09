# Dynamic features — littlewolf.coffee (first page: home)

Curated from `stardust/first-page/dynamics/dynamic-features.generated-plan.md` (26 draft rows → 12).
Target host: https://main--littlewolf--sanyasandal.aem.page

## Listings contract
none — the home page has no listing blocks.

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hero-slider | Slick hero slideshow (3 slides, autoplay, arrows + dots) | M | home | rebuild-native | block `slideshow` | full | interim built | carousel | none | `.slideshow.slick-initialized`, 3 `.slick-dots` |
| 2 | map | Google Maps JS map (API key + cloud mapId `1814adab743a69f2`, marker at "125A High Street Ipswich, MA 01938") | V | home | embed-passthrough | block `map` | full if the key allows the EDS hosts | interim built | maps-js | owner: add `*.aem.page`, `*.aem.live` and the production host to the key's HTTP-referrer allowlist | `data-api-key`, `data-map-style-id` on `.map-container` |
| 3 | newsletter | Footer newsletter form → POST `/contact#newsletterFooter` (Shopify customer, tag newsletter) | F | all pages (footer) | rebuild-native | footer (chrome) | partial | interim: form posts to the Shopify origin | form-post | owner: production endpoint (Shopify customer form stays, or Klaviyo/Mailchimp list) | `#newsletterFooter`, `form_type=customer` |
| 4 | search | Header search icon → `/search` (Shopify predictive search overlay) | S | all pages (header) | index-backed | widget `search` | partial | interim: link to the Shopify `/search` | site-search | owner: EDS query-index search, or keep Shopify search | `.icon-search`, `.search-overlay` |
| 5 | cart | Header cart icon + side cart (`/cart`, ajax cart) | X | all pages (header) | decided-out | — | none | interim: link to the Shopify `/cart` | commerce | owner: commerce stays on Shopify (headless / subdomain)? | `.icon-cart`, `.side-cart` |
| 6 | account | Sign in → `/a/account/login` | X | all pages (header, side nav) | decided-out | — | none | interim: link to the Shopify origin | auth | owner: same as cart | `.icon-user` |
| 7 | side-nav | Hamburger side navigation drawer | M | all pages (header) | rebuild-native | runtime (header) | full | interim built | drawer | none | `.nav.side-nav` |
| 8 | sticky-header | Fixed compact header bar on scroll (`.header.scrolled .bar.fixed`) | M | all pages | rebuild-native | runtime (header) | full | interim built | scroll-morph | none | `.bar.fixed` |
| 9 | tags | GTM, Google Analytics/Ads, ad pixels, Klaviyo, Mailchimp (chimpstatic, mcjs), static-tracking | T | all pages | embed-passthrough | embed (head/martech) | full | pending | tags | owner: which tags run on the new host; property ids | 3rd-party hosts in `_dynamics.json` |
| 10 | apps | Bold subscriptions (ro.boldapps.net), Skio, delivery timer, POWR, formbuilder, pc-quiz, shop.app | A | product/subscription pages | static-snapshot | — | none | undecided — revisit at rollout | vendor-apps | owner: which apps survive the re-platform | 3rd-party hosts in `_dynamics.json` |
| 11 | analytics-collect | First-party POST `/api/collect` (Shopify analytics) | A | all pages | decided-out | — | none | register | platform-telemetry | none | host-bound on the EDS host |
| 12 | settings | Shopify settings object / locale `us` | A | all pages | static-snapshot | content | full | n/a | platform-config | none | inline `Shopify` global |

## Decision batch
1. **Commerce (rows 5, 6, 10):** do cart, checkout, accounts and subscription apps stay on Shopify? Interim tier: every commerce link points to the Shopify origin.
2. **Map key (row 2):** allow the EDS hosts on the Google Maps API key's referrer list.
3. **Newsletter endpoint (row 3)** and **search (row 4):** keep the Shopify endpoints or move them.
4. **Tags (row 9):** which tags and property ids run on the new host.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| cart / checkout | session-bound commerce on Shopify | links go to the Shopify storefront until the owner decides on headless commerce |
| account sign-in | session-bound auth on Shopify | same as cart |
| `/api/collect` | Shopify platform telemetry | no consumer on EDS |
