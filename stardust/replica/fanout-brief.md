# Replica fan-out brief — archetype prototypes (Phase 3 + 4), littlewolf.coffee

You recreate ONE OR MORE archetype pages of https://littlewolf.coffee/ (a Shopify store) as clean
semantic HTML/CSS prototypes and gate them against the live page. Same design, same content —
no redesign, no rewording, no "improvements". Project root: /Users/ssandal/repos/GW/littlewolf.

## Read first (once, by section — never whole files)
- Skill card: /Users/ssandal/adobe-skills/plugins/stardust/skills/replica/SKILL.md (Phase 3, Phase 4 only).
- `node stardust/scripts/replica/section.mjs <doc> --list`, then ONE heading per call, for:
  `.../replica/reference/recreation-procedure.md` (Authoring order, CSS lifting, Granularity parity,
  Carousels, Interaction parity) and `.../replica/reference/source-fidelity-gate.md` (Pass bar, Iteration discipline).
- Reading discipline: captured JSON via `stardust/scripts/replica/json-query.mjs`, captured HTML via
  `html-slice.mjs`, CSS via `css-rules.mjs`, instrument output via `run-bg.mjs wait` / `log --grep`.
  Never `cat` a big file, never read a full-page screenshot (one crop per fact; `stardust/scripts/thumb.mjs`
  for the one gestalt read; `node stardust/.work/crop.mjs <png> <out> <y> <h>` crops).
  Script flags: `--help`, never the source.

## Inputs you have
- Captured page: `stardust/current/pages/<slug>.json` (verbatim content) + `<slug>.html` (rendered DOM)
  + `stardust/current/assets/screenshots/<slug>.png` (1440 ground truth).
- Theme CSS already downloaded: `stardust/first-page/capture/css/colors.css` (the 189 KB theme sheet —
  query it with css-rules.mjs), `inline.css` pattern: extract each page's own `<style>` blocks from its
  captured HTML yourself. Theme JS: `stardust/first-page/capture/colors.js` (grep for config values).
  Source breakpoints: max-width 960px and 620px. Shell: body max-width 2000px; ≥2060px sections inset 30px.
- Measure live boxes + computed styles at 1440 AND 360 BEFORE authoring:
  `node stardust/scripts/replica/measure.mjs <live-url> --width 1440,360 --selectors "…"` (write output to a
  file under `stardust/replica/capture/<slug>/` and read it back by grep).

## The gated shared layer — import it, NEVER edit it
`stardust/prototypes/shared.css` (tokens, fonts, buttons `.btn` / `.btn.border` / `.btn.circle`, header,
side nav, footer) and `stardust/prototypes/shared.js` (header scroll morph + drawer) are gated on home.
Copy the header + side-nav + footer markup VERBATIM from `stardust/prototypes/index-proposed.html`
(everything outside `<main>`). Your page wraps its content in `<main class="main" id="MainContent"><div class="layout">…</div></main>`
(the live page's content root is `.main .layout` too — gate with `--main ".layout"`). If the chrome
differs on your page or shared.css needs a change, DO NOT edit it: write the request to
`stardust/rollout/foundation-requests.md` (append one line) and report it.
Your files: `stardust/prototypes/<slug>-proposed.html`, `<slug>-proposed.css`, optional `<slug>-proposed.js`.
Assets: download images from the live CDN (`https://littlewolf.coffee/cdn/shop/files/…`, real-Chrome UA via curl)
into `stardust/prototypes/assets/media/<slug>/` and into `stardust/current/assets/media/<slug>/` (originals,
for the later DA upload). Every `url()` must be local — never hot-link the source host.

## Serving and gating
- Prototypes are served at http://localhost:8793/ (python http.server over stardust/prototypes, already running —
  probe with curl; never start or kill servers on 8791/8793/3000).
- One command per round, in the background, never foreground:
  `node stardust/scripts/replica/run-bg.mjs start --name <slug>-<w>-iterN -- stardust/scripts/replica/gate.sh <slug> "<live>" "http://localhost:8793/<slug>-proposed.html" <w> iterN [--full] --main ".layout"`
  then `node stardust/scripts/replica/run-bg.mjs wait` (repeat while exit 75). First round per width and the
  confirmation round run `--full`; rounds between are pixel-only. Prefix job names with your slug.
- Pass bar per width (1440 AND 360): pixel ≤ 10 % (aim ≤ 3 %), |Δh| ≤ 8 px, content-diff 0 🔴 AND 0 nothing-lost 🟡,
  clip-probe Clipped 0, overflow ok, chrome crops ≤ 2 % (crop-compare header band 0..165 at 1440 / 0..90 at 360,
  and the footer band; chrome-parity with `--no-defaults --region "header=.header|.header" --region "footer=.footer|.footer"`
  because the live page has no <header>/<footer> element — gate.sh's own chrome-parity line is a known false ✗).
  Then `cap-probe.mjs <live> --against <proto> --design DESIGN.json --slug <slug> --main ".layout"` → PASS.
- HARD CAP 3 iterations per width; then log residuals and stop. Fixes come off instruments (measure.mjs
  --against, anchor.mjs, crop-compare of the first hot band), never eyeballing.
- Accepted changes (Slick/Swiper clones, JOINed duplicate links, hidden responsive twins, h1→h2 role parity)
  go to `stardust/replica/accepted.json` ONLY through
  `node stardust/scripts/replica-accept.mjs '[{"kind":"…","text":"…","root":".layout","reason":"…"}]'`
  (lock-safe; another agent writes the same file). Always give `text`. Never accept a real loss.
- Dynamic widgets (cart add, variant pickers, Skio/Smartrr/Quiz Kit, HubSpot, countdown): recreate the
  CAPTURED initial state statically + the client-side behaviour that needs no backend (variant pill
  switching, accordions, carousels); never call Shopify APIs. Dispositions are in `stardust/dynamic-features.md`.
- Interaction parity after the static gate: `motion-observe.mjs` on live and prototype with the same pokes,
  `motion-compare.mjs`, implement only behaviours that fired.

## Do not
- edit shared.css/shared.js/index-proposed.*, state.json, status.jsonl, progress.json, root DESIGN.* files, blocks/, content/, git;
- run extract, deploy, or anything that writes to DA / GitHub;
- invent content (placeholders and lorem ipsum stay as captured).

## Report (≤ 300 words, your final message)
Per slug: final pixel % and Δh at 1440 and 360, content-diff 🔴/nothing-lost, chrome crops, cap-probe verdict,
iterations used, residuals, accepted entries added, foundation requests, the modules you built (name → CSS
class root → which captured section) and anything an EDS block author needs to know (repeat groups, variants,
JS behaviours, captureState entries with what must be restored at delivery). Also write the same data as JSON to
`stardust/replica/progress-<slug>.json` (shape: like `types.home` in stardust/replica/progress.json).
