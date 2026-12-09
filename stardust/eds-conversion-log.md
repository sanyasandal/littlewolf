# EDS conversion log — littlewolf.coffee

## index (home) — 2026-12-09
| section | block / content | decode tier | note |
|---|---|---|---|
| hero | `slideshow` | template-slotted | fixed composition; rows = slides (image, copy) |
| intro | default content + section style `intro` | — | D1: prose + one em-link button |
| featured rows | `featured` | reconstructive (repeat group) | card-as-link (EW6) — source roles: title + "Shop now" are body text inside one row link |
| map band | `map` | template-slotted | davids-model 🟡 D1 justified: a bespoke interactive component (Google Maps JS behind the card); the card is the authored prose, the map centres on the directions link's `daddr` |
| chrome | `header` / `footer` from `/nav`, `/footer` | template-slotted | newsletter form definition-driven in block JS (@ew-exempt) |

Lint: `npm run lint` clean. block-roundtrip --ew: 0 🔴, editable 16/16.

## Site templates — 2026-12-09
| template | blocks / content | decode tier | notes |
|---|---|---|---|
| product (37) | `product` (+ shared `scripts/accordion.js` tabs), rail `product-cards` in a `related` section | template-slotted | key rows (Price, Compare at, Variants, Subscription, Availability, Description, Delivery) are @ew-exempt labels; options/variants are cart-add links (interim commerce tier); tab icons authored (`:leaf:`, `:box:`) |
| listing (9) | `product-cards` (`paged` on all/shop: 24 per page, ?page=N) | reconstructive | card-as-link (EW6); hidden price/title/vendor like the theme; empty collections keep the theme's sentence |
| blog index | blog-header section + `posts` | reconstructive | |
| article (4) | default content + section style `article`; widgets `share`, `comment-form` | — | comment form posts to the Shopify comments endpoint (interim) |
| static / form (8) | default content + section style `page-body` (`centered`, `big-title`, `center-col`), `columns two-column`, `table`, `embed` (careers HulkApps), widget `hubspot-form`; FAQ = `/fragments/faq` (`accordion`) | — | bare `<br>` runs folded into paragraphs by the encoder |
| merch | `featured merch` | reconstructive | |
| subscribe | `subscription-options` | template-slotted | static-snapshot; later builder steps kept hidden |
| subscriptions-1 | `split-hero` | template-slotted | Get started → Shopify-hosted Quiz Kit (interim) |

Lint: `npm run lint` clean. davids-model-lint 0 🔴 (90 🟡: D3 optional cells, D1 stock fragment). block-roundtrip --ew: featured/subscription-options/columns closed; product verified via the dev-server harness (round-trip harness cannot resolve the shared module import) — 0 🔴 / 0 nothing-lost after the `+` glyph became an h3; product-cards / posts differ from the prototypes only by localized hrefs (accepted). EW editable 100 % on every block, dead 0, duplicated 0.
Delivered check (preview, main branch): 66/66 `.plain.html` 200, 0 about:error. Pages without an h1 mirror the source (its only h1 there is the logo).
