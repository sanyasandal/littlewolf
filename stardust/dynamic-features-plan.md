<!-- stardust:provenance
writtenBy: stardust:dynamics (Phase 3 triage)
writtenAt: 2026-12-09
track: site-scope
readArtifacts: stardust/dynamic-features.md, stardust/dynamics/dynamic-features.generated-plan.json, stardust/current/_dynamics.json
target: https://main--littlewolf--sanyasandal.aem.page
-->
# Dynamic features plan — littlewolf.coffee → EDS

This plan is not implemented. Phase 4 (implement) and Phase 5 (verify) run later, from `replica` handoff / `rollout` B2–D2. Row numbers refer to `stardust/dynamic-features.md`.

The rule is static first, then wire. Every page has to work as a static page before any phase below replaces a degradation with live behaviour.

## Phase 0 — Static degradations (ships with the archetype migration)

| rows | degradation | authoring contract |
|---|---|---|
| 1, 2, 8 | The product-detail block shows the captured price, the variant pills and an "Add to cart" link to a Shopify cart permalink on the Shopify-hosted domain (set in D1; placeholder until then) | product-detail block rows: gallery, title, price, options, description, accordions |
| 3 | Prices and availability come from the 2026-12-09 snapshot | product page `<meta>` per § Listings contract |
| 4–7 | The subscription picker shows as a static "Subscribe & save" note. `/pages/subscribe` and `/pages/subscriptions-1` ship as settled-DOM snapshots, with their CTA linking to the Shopify-hosted page | none |
| 14 | Comments are read-only text; there is no form | none |
| 15 | The footer form captures locally and says "no backend connected" | footer fragment |
| 16, 17 | Wholesale: HubSpot embed marker. Careers: a "Apply on our shop" link-out (no form) | none |

## Phase 1 — `self` set (autonomous, after the static path is green)

| rows | deliverable | form | effort |
|---|---|---|---|
| 19 | Header: hamburger side-nav drawer (nav, social, App Store link), active-link underline, search overlay, cart-drawer shell (empty state until D1), App Store strip. Static, not sticky | `blocks/header` runtime | M |
| 20 | Native `<details>` accordions for FAQ and the product tabs | block CSS/JS | S |
| 21 | Hero carousel: 3 slides, arrows, dots | block | S |
| 2 (UI) | Client-only variant switching from a per-product variant JSON snapshot (price, availability, variant id) | product-detail block | M |
| 18 | Countdown to the next roast day (Mon/Tue/Wed, 6 am cut-off; D4 confirms), hidden on unavailable products | runtime widget | S |
| 10 | `/search` page plus a search widget over the query index. The header form posts `?q=` and also accepts `options[prefix]`. Title matches rank first; results render as product cards | `widgets/search` + `/search` content page | M |
| 11, 12, 13 | Collection grid (filter the index by `collections`, client pagination at 24), recommendations rail (same collection, excluding self, 4 cards), blog index | blocks reading `/query-index.json` | M |
| 22 | Map band using a keyless Google Maps embed URL, plus the info card | embed | S |
| 27 | Prices keep the captured money format | none | — |

Index prerequisite (D7): the listings and search index has to be configured through the tools.aem.live configuration service, per AGENTS.md. Do not author `helix-query.yaml`, which the dynamics skill would otherwise do (rule 8). Then publish the pages and poll `/query-index.json` (no more often than every 5 s, bounded).

## Phase 2 — Owner-gated (one decision batch: D1–D7)

| rows | deliverable once decided | needs |
|---|---|---|
| 1, 2, 8, 9 | Storefront Cart API in `scripts/` (cart create/add/lines), cart-drawer widget, checkout hand-off to `cart.checkoutUrl`, account link to Shopify customer accounts | D1: Storefront token, checkout domain |
| 3 | Live price/availability reads (Storefront API) or a scheduled resync into the variant JSON snapshots | D1 |
| 4 | Skio selling-plan picker fed from `sellingPlanGroups`; selling-plan id passed in cart lines; portal link | D2 |
| 5–7 | Per the owner: drop Bold, embed Quiz Kit, or keep Smartrr and Quiz Kit as link-outs | D2 |
| 15 | Newsletter widget posting to the chosen list endpoint (Klaviyo client API, or Shopify customer via a relay) | D3 |
| 16 | HubSpot embed with the owner's portal/form ids | D3 |
| 17 | Careers form rebuilt from a human capture, submission blocked until a secured intake is named (regulated-pii rule) | D3 |
| 23–26 | Martech contract scaffolded disabled (`--martech`), owner-enabled. Decided-out rows recorded once the owner states them | D6 |

## Verification (Phase 5, `stardust/dynamics/parity.json`)

- `search-query`: "kercha" expects count 1 and title "Kercha"; "mug" expects count 10, top titles Winter Little Wolf Mug 8oz, Signature Drinks Sticker Sheet, Little Wolf Candle (count parity holds over the migrated corpus; a smaller corpus is a parity note).
- `listing-count`: /collections/coffee 16, /collections/merch 18, /collections/subscriptions 8, /collections/gift-subscription 1, /collections/all and /shop 24 on page 1 (paginated); recommendations 4 per product.
- `element-present` + `interaction`: hamburger opens the drawer and Escape closes it, the search overlay opens, accordions toggle, the carousel advances, variant click changes price and the variant id.
- `form-submit`: footer newsletter shows the local-capture message (interim) and, after D3, reaches the endpoint.
- `chrome-compare`: header parity against `stardust/current/chrome/header-contract.json`. The contract missed the hamburger and the cart drawer, so re-record it with a wider root, or add these checks by hand.
- `host-bound`: re-probe the 4 Shopify paths. They are expected to stay dead and are not a defect once the owner confirms them as decided-out.

## Owner decision summary

D1 commerce backend/domain · D2 subscription vendors · D3 forms intake (+ careers human capture) · D4 countdown rule · D5 placeholder/empty content · D6 tags/analytics/maps key · D7 index config token. Hands-off assumptions in use: D4 schedule (FAQ copy) and D5 (placeholder blog kept as captured).
