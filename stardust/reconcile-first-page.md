# RECONCILE — first page (home, Track A) against the site scope (Track B) — 2026-12-09

Promotion: Track B's `stardust/current/{PRODUCT.md,DESIGN.md,DESIGN.json}` replaced the bounded-single
root spec verbatim; `stardust/direction.md` rewritten (roster caps: 66 pages, 7 types).

| # | check | verdict | notes |
|---|---|---|---|
| 1 | Page type | confirmed | `index` = `landing`, its own archetype (1/1). |
| 2 | Blocks | confirmed | `slideshow` ↔ candidate-hero-slideshow (home only); `featured` ↔ candidate-featured-row (home + `/pages/merch` — merch reuses the block; any merch-only look becomes a variant class when that archetype is recreated, never a fork); `map` ↔ candidate-map-band (home only); the intro is default content + section style `intro` (rich-text band). |
| 3 | Chrome | confirmed, 1 deferral | one header and one footer variant on 66/66 pages, both documents (`/nav`, `/footer`) cover them. Track B's header-contract recorder missed the hamburger and the cart drawer: the drawer is built (body.browsing push, as the theme); the side-cart drawer is deferred (commerce, D1). Track B's "static header (not sticky)" is corrected by motion-observe: the theme shows a fixed compact bar past the 24px strip (`.scrolled`, `.solid` +50px) — built. |
| 4 | Dynamics | corrected | every first-page row maps to `dynamic-features.md` (hero-slideshow #21, map #22, newsletter #15, search #10, cart #1, account #9, header-chrome #19, tags #23, apps #5/#24, collectors #25, settings #27). Interim tiers aligned: newsletter posts to the Shopify customer endpoint (`little-wolf-coffee-roasters.myshopify.com/contact`); map keeps the Maps JS API with the site key + cloud mapId (needs the EDS hosts on the key's referrer list — D6). |
| 5 | Listings | confirmed | home emits `title` + `description` (+ og image from the first image) — the `page` listings contract (search only). |
| 6 | Scope | confirmed | app-routed paths (sign in, search, cart) point at the Shopify storefront host, never at EDS paths; every other link is a root-relative EDS page of the roster. |
| 7 | Canon | confirmed | base styles, tokens and breakpoints (960/620, shell 2000px, ≥2060 section inset) match the promoted spec; no target breakpoints. |
