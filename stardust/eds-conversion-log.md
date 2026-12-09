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
