<!-- stardust:provenance
writtenBy: stardust:extract
writtenAt: 2026-12-09
track: site-scope
readArtifacts: stardust/current/pages/*.json (66), stardust/current/_brand-extraction.json, stardust/current/_crawl-log.json
synthesizedInputs: none
stardustVersion: 0.10.0
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web (Shopify online store, littlewolf.coffee)

## Users

_provenance: inferred — from nav, product mix and copy._
Coffee drinkers buying whole-bean or ground specialty coffee for home (8oz/2lb/5lb bags), subscribers (recurring and gift/prepaid), visitors to the Ipswich roastery café and the Boston Seaport café, wholesale/office buyers (Wholesale inquiry, Office Coffee), and merch buyers (mugs, tees, totes, candles, gift cards).

## Product Purpose

Little Wolf Coffee Roasters is a specialty roaster in Ipswich, MA. The site sells single-origin coffees and blends, coffee subscriptions (one-time vs. subscribe-and-save, gift subscriptions, Roaster's Choice), instant coffee, equipment and merch; it also points to the cafés, wholesale and careers.

## Positioning

"Good Coffee & Companions" — "We source the highest quality coffee and roast it with care, but believe a cup can only be as good as the company you share it with." Quality sourcing with a friendly, community voice; every coffee lists tasting notes, origin, farm, process, elevation, varietal and importer.

## Capabilities and Constraints

- Commerce on Shopify: cart drawer, `/cart/add` product forms with variant pills (size/colour/style/value), Skio subscription plan picker on product pages (Bold Recurring Orders script also loaded site-wide), Shopify customer accounts (`/a/account/login`), gift card product, product recommendations.
- Subscription funnels via apps: Smartrr subscription builder (/pages/subscribe) and Quiz Kit (/pages/subscriptions-1).
- Forms: newsletter in the footer (Shopify customer form; Klaviyo and Mailchimp scripts also present), HubSpot wholesale inquiry, HulkApps careers application form, blog comment forms.
- Delivery countdown banner (third-party timer app) on in-stock product pages; Google Map on the home page.
- Roast schedule constraint stated across pages: online orders roasted Mon/Tue/Wed, shipped the next day.

## Brand Commitments

- Register: **brand** (marketing storefront, illustration-led).
- Personality observed: warm, playful, crafted, neighbourly (wolf mascot, "Companions").
- Single brand hue (Little Wolf Blue `#188ffb`) on oat `#f4f2f1`; Cardo serif headlines; hand-drawn wolf illustrations.
- Observed anti-references: none stated by the site.

## Evidence on Hand

- `stardust/current/pages/<slug>.json` + `.html` — 66 live Playwright captures (typed, with `slots`).
- `stardust/current/assets/screenshots/` — full-page screenshots + thumbnails.
- `stardust/current/_brand-extraction.json`, `_computed-styles.json` (1440 + 360), `DESIGN.md`, `DESIGN.json` (module catalogue + cap model).
- `stardust/current/assets/logo.png`, `favicon.png`, `assets/fonts/` (Cardo, Maison, fortescue, Poppins, Work Sans).
- `stardust/current/_crawl-log.json` (discovery, vision check, dynamic reach), `_dynamics.json`.

## Product Principles

_provenance: inferred._
1. Coffee information first: every coffee shows origin, process and tasting notes.
2. Roast-to-order honesty: roast/ship days and countdowns are surfaced at the point of purchase.
3. Subscriptions are a primary path (nav item, home row, builder and quiz).

## Accessibility & Inclusion

8% of images carry empty alt text; "here" is used as a link label on /pages/subscriptions-1 and /pages/wholesale; the third-party countdown and HubSpot form bring off-brand contrast choices. No CSS custom-property token layer is present.
