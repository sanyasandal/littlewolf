# Inconsistency register — littlewolf.coffee

The ONLY permitted design deltas for this replica run. No audit was requested and no
user items were supplied, so nothing is `applied`: a pure replica. Deferred entries ride
along as a handover list and change nothing in this run.

## R-01 — Text contrast below WCAG AA on the canvas

- **Evidence:** footer headings/links/join button #b3b3b3 on #f4f2f1 ≈ 1.9:1; brand blue #188ffb text on #f4f2f1 ≈ 3.0:1 (live computed styles, first-page/capture/measure-live.txt; impeccable design hook low-contrast on prototypes/index-proposed.html).
- **Finding:** body-size text fails 4.5:1 site-wide (a defect, not a taste call).
- **Minimal change:** none applied. Owner decision: darken the footer grey and/or the small-text blue.
- **Status:** deferred
- **Where:** all page types (footer, body copy)

## R-02 — About page's inline h1 rule leaks into the footer and the FAQ band

- **Evidence:** `/pages/about-us` carries a content `<style>` `h1 { font-size: 90px !important; line-height: 100px !important }` (≥621px; stardust/replica/capture/pages-about-us/inline.css L70). The theme marks the footer column titles as `<h1>`, so on this page they render with a 100px line-height: footer 279px tall vs 199px on the other 65 pages (live probe 2026-12-09: cols 171/156/150 vs 91/76/75).
- **Finding:** the shared footer and the shared FAQ band differ on one page only (FAQ heading 90/100 and 48/58 vs Cardo 40/55 on the 7 other FAQ pages), caused by page content restyling shared modules — an internal inconsistency, not a design choice.
- **Minimal change:** the footer and the FAQ heading keep their site-wide geometry on every page; the page's own title keeps 90/100 (48/58 ≤620) as a page variant. No other change.
- **Status:** applied
- **Where:** `/pages/about-us` footer band — expected gate delta: live document +80px at 1440 (footer 279 vs 199) and +114px at 360 (footer 609 vs 495); plus the FAQ heading (−45px at 1440, −3px at 360); deltas sit in the FAQ and footer bands only, everything above them matches.

## R-03 — Smartrr's page stylesheet leaks into the footer on /pages/subscribe

- **Evidence:** the Smartrr builder ships a page stylesheet with global `h1 { font-size: 90px !important; line-height: 90px !important }` (48/58 ≤425px; stardust/replica/capture/pages-subscribe/subscription.scss.css @79/@384). The footer's `<h1>` column titles pick up the line-height: live footer 269px at 1440 (cols 161/146/140) and 646px at 360, vs 199/495 on the other pages.
- **Finding:** same class as R-02 — page-level CSS restyles the shared footer on one page.
- **Minimal change:** the footer keeps its site-wide geometry; the builder's own heading keeps 90/90 (43.2/58 ≤425). No other change.
- **Status:** applied
- **Where:** `/pages/subscribe` footer band — expected gate delta: live document +70px at 1440, +151px at 360, footer band only.
