---
name: Little Wolf Coffee (current state)
description: Specialty coffee roaster storefront on Shopify — one bright blue on an oat ground, serif headlines, hand-drawn wolf illustrations.
colors:
  primary: "#188ffb"
  primary-hover: "#7cc0fd"
  oat: "#f4f2f1"
  white: "#ffffff"
  grey-inactive: "#b3b3b3"
  ink: "#333333"
  muted: "#888888"
  countdown-blue: "#0089ff"
  countdown-pink: "#ffb2c5"
  alert: "#ff2a00"
typography:
  display:
    fontFamily: "fortescue-bold, Times New Roman, serif"
    fontWeight: 400
  headline-1:
    fontFamily: "Cardo, serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: normal
  headline-2:
    fontFamily: "Cardo, serif"
    fontSize: "29px"
    fontWeight: 700
  headline-3:
    fontFamily: "Cardo, serif"
    fontSize: "18px"
    fontWeight: 700
  lede:
    fontFamily: "Cardo, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "Maison Regular, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "21px"
  button:
    fontFamily: "Poppins, sans-serif"
    fontSize: "15px"
    fontWeight: 400
rounded:
  none: "0px"
  sm: "3px"
  md: "5px"
  pill: "40px"
  circle: "50%"
spacing:
  button-y: "8px"
  button-x: "18px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "8px 18px"
  button-outline-hover:
    textColor: "{colors.primary-hover}"
  variant-pill:
    textColor: "{colors.grey-inactive}"
    rounded: "{rounded.pill}"
  countdown-banner:
    backgroundColor: "{colors.countdown-blue}"
    textColor: "{colors.white}"
---

<!-- stardust:provenance
writtenBy: stardust:extract
writtenAt: 2026-12-09
track: site-scope
readArtifacts: stardust/current/_brand-extraction.json, stardust/current/_computed-styles.json (66 pages × 1440/360), stardust/current/DESIGN.json#extensions.breakpoints (cap-probe, 10 archetypes)
synthesizedInputs: none
stardustVersion: 0.10.0
-->

# Design System: Little Wolf Coffee (current state)

## Overview

Descriptive snapshot of https://littlewolf.coffee as captured on 2026-12-09 (66 pages, Shopify theme assets `/cdn/shop/t/31`). The site is single-hue: Little Wolf Blue `#188ffb` carries text, headings, links, borders and the logo on an oat `#f4f2f1` page ground. Character comes from hand-drawn blue wolf illustrations (home feature rows), serif Cardo headlines and outlined buttons. Register: **brand**.

## Colors

- **Little Wolf Blue `#188ffb`** — primary; text, headings, links, button borders, nav (6620 weighted occurrences; source `#shopify-section-header … li a span`, /pages/privacy).
- **Oat `#f4f2f1`** — page and footer ground (largest background area).
- **White `#ffffff`** — side-nav text, info cards, map card.
- **Light Blue `#7cc0fd`** — hover state for links and outlined buttons (census `hover[]`).
- **Inactive Grey `#b3b3b3`** — unselected variant pills, newsletter input border.
- **Ink `#333333`** / **Muted `#888888`** — accordion copy, secondary text.
- **Countdown Blue `#0089ff`** + **Countdown Pink `#ffb2c5`** — the delivery-timer banner on product pages (third-party app styling).
- **Alert `#ff2a00`** — Roaster's Choice Exclusive warning copy.
- Vendor colours (Facebook `#3b5998`, Twitter `#4099ff`, Google Maps tiles) are not brand tokens.

## Typography

- **Cardo 700** — all h1–h3 (h1 40px, h2 29/30px, h3 18px); also the 20/28 home lede at 400.
- **Maison Regular** — body copy, 15px / 21–28px. Commercial face (Milieu Grotesque); licence needed to self-host.
- **fortescue-bold** — display titles on the home feature rows and about hero. Commercial/unknown licence.
- **Poppins 400/700** — buttons and inputs (15–17px).
- **Work Sans** — a few minor headings.
- Scale audit: **ad-hoc** (90 / 60 / 48 / 40 / 32 / 30 / 29 / 18.72 / 18 / 15 px; no consistent ratio).

## Layout

- Shell cap: **2000px** `max-width` on every archetype (cap-probe, probe width 2560); footer surface caps at 1940px. Home slideshow track caps at 1940px (cap register entry).
- Module caps inside the shell: product/page bodies 850–1100px, 400px info/form columns.
- Header: centred logo row with hamburger (left) and account/search/cart (right), nav row beneath, active link underlined.
- Collections: 4-up product grid. Product: gallery left, buy box right; two gallery variants (single image vs thumbnail rail).
- Mobile (360): h1 stays 40px; layouts stack.

## Elevation & Depth

Almost flat. One soft card shadow `rgba(23,24,24,.05) 0 0 5px, rgba(0,0,0,.07) 0 1px 2px` (subscription plan cards, 20 instances); everything else sits flat on oat.

## Shapes

Square buttons (0px radius, 2px outline). 40px pills for variant selectors (cross-page mode, 248 instances). 50% circles for slideshow dots and social icons. 3px/5px on small inputs and accordion panels.

## Components

- **Outlined button** — 2px `#188ffb` border, blue Poppins text, transparent ground, 8px 18px; hover to `#7cc0fd`.
- **Variant pills** — rounded 40px radio labels; selected blue, inactive grey.
- **Accordion** — `<details>` with Cardo 18px title and a `+` marker (FAQ section, product Farm Info / Shipping tabs).
- **Product card** — portrait image, price ("From $20.00"), title, vendor, optional "New" tag.
- **Delivery countdown banner** — full-width blue bar above the product title ("Order now to have your order roasted and shipped in …").
- **Footer** — three columns (Let's Talk!, Connect with us, Sign up to our mailing list) with a newsletter email input and Join button.
- Module catalogue (candidates): `DESIGN.json#extensions.modules`.

## Do's and Don'ts

- Do keep a single blue on oat; the brand has no second hue.
- Do keep the hand-drawn illustrations as the home's visual signature.
- Don't treat the countdown pink, the HubSpot orange submit or vendor map colours as brand tokens — they are third-party styling.
