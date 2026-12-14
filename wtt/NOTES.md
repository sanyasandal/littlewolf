# Walk the Talk — implementation notes

The Site Instinct trial notes below are historical. Its generated packs, reports and caches
were cleared for the latest-toolkit restart; current results are in `wtt/.out/`.

## Fresh restart — 2026-12-12

- Upstream: `sureshsharm_adobe/site-instict`, merged revision
  `fce63864919a967ccbd4117faa364989851513a0`. The toolkit is now named Walk the Talk.
  Fetched into an isolated session copy; the original toolkit checkout was not modified.
- Removed the legacy `instinct/` runtime, generated reports, baseline, packs and caches.
  Preserved the site profile, approved personas, site content and historical notes.
- Local-only service: `http://localhost:8789/wtt`. Preview: `http://localhost:3003/`.
  Report panel: `http://localhost:3003/tools/wtt/test-drive.html`.
  Text prefilling, hands-free, submit/consent automation and panel-triggered runs remain disabled.
- Local compatibility changes: URL-safe command entrypoints, real HTTP navigation validation
  in Test Drive, loopback binding, accurate selection probes, visual-viewport-aware overlay
  placement, and focus-only visitor-control candidates/plans. The source toolkit is unchanged.
- Independently validated pack: 42 pages, 1,536 controls, 106 visitor-only controls,
  155 effective opener probes, 42 forms, zero no-effect probes.
- Fresh real-JAM baseline (`Qwen/Qwen3.6-27B`): four approved personas each succeeded in their
  one run. Steps: beans 1, recurring delivery 1, cafe visit 5, wholesale 1.
  Eight model calls, zero cache hits. Synthetic visitors are a signal, not proof.
- Bounded desktop action report: 14/14 controls worked on homepage, cafe and product pages;
  no model calls for those named controls. This is not a full-site command success rate.
- Actual desktop/mobile checks without CSP bypass: panel bounds, drawer avoidance/return,
  Escape interruption, off-site confirmation, zero cart clicks or form submissions.
  Real JAM "add this coffee to cart" focuses the actual button; quantity changes return unsupported.
- Remaining limitations: MENU after scrolling is excluded by the presentational fixed-header
  profile; quantity controls do not exist in EDS; microphone speech still requires a real
  human/browser check. Accessibility findings remain unremediated.
- Validation: `npm run wtt:test` (46 passing), `npm run --prefix wtt test:browser`
  (17 passing), `npm run lint` (passed), `git diff --check` (passed).

Facts this project relies on, with sources. **Re-verify each section against the live docs
and the installed CLI (`aem --version`, `aem content <cmd> --help`) before relying on it.**
Update the "verified" line, and record anything that changed. The pre-filled values were
verified when the skill was written (2026-11, aem CLI 16.21.x, TypeSafe OpenAPI v0.2.0).

## Published state
- query-index (https://www.aem.live/developer/indexing): `/query-index.json` reflects the
  **live** partition (published pages) by default; `?offset=&limit=` (default limit 1000);
  `lastModified` in unix seconds. Spreadsheet indexing is not supported in DA.
- Admin status (https://www.aem.live/docs/admin.html):
  `GET https://admin.hlx.page/status/{org}/{site}/{ref}/{path}` → `live.status`,
  `live.lastModified`, `live.sourceLastModified`, `live.sourceLocation`; auth with
  `X-Auth-Token` / `Authorization: token <key>` when the site is not public.
- DA source timestamps: `HEAD https://admin.da.live/source/{org}/{site}/{path}` →
  `last-modified` (Bearer IMS token); `GET /list/{org}/{site}/{path}` → items with lastModified.

## Audit log and webhooks
- Integrations (https://www.aem.live/developer/integrations): poll the Audit Log API for
  publish-based triggers.
- `GET https://admin.hlx.page/log/{org}/{site}/{ref}?since=5m` (or from/to, nextToken) →
  `{from, to, entries[], nextToken, links.next}`; publish = POST + route live;
  unpublish = DELETE + route live; bulk entries use `paths[]`. Needs `log:read`.
- Webhooks (https://www.aem.live/developer/webhook): register with
  `POST https://api.aem.live/{org}/sites/{site}/config/webhooks.json` `{url, secretId}`
  (x-auth-token); called **at most once a minute** with `{org, site, nextToken}`; max 2
  webhooks per site; non-2xx → the log position is not advanced (retry on next call).

## DA / Experience Workspace (https://www.aem.live/docs/ew/, https://docs.da.live/developers/api)
- Source docs: `<body><header></header><main><div>section</div>…</main></body>`; blocks are
  `<div class="name variant">` with row/cell divs; `section-metadata` block inside sections.
- Sheets: `{":type":"sheet", total, limit, offset, data}` or multi-sheet with `:names`;
  tabs prefixed `private-` are private; EDS does not accept a named single sheet from DA.
- Sheets are not public until previewed/published (authors do that; we never do).

## Jev / TypeSafe (https://docs.typesafe.ai)
- `POST https://api.typesafe.ai/v1/systemone`, `Authorization: Bearer <TYPESAFE_API_KEY>`.
- body `{model, state, questions}`; question types `choice` (≤255 criteria), `score`
  (≤10 levels), `noul` (answer `noul` = P(true), no confidence field), `box`.
- response `{model, answers, usage}`; `x-typesafe-request-id` header.
- Limits: 32k tokens per question (state + one question), 64k per request; rate limits per
  org (console). **~1,200 rpm is NOT documented.** Latency "about 100 ms" (docs).
- Pricing: $0.042 per 1M input tokens, output free.
- `system-one-adapter-python` is an LLM-backed stand-in for comparison, not a Jev client.

## JAM (Research-Adobe/jam docs/api.md)
- verified: <date>
- API: `POST https://pluto-prod-xingyul-jam-0-8000.jobs.colligo.dev/v1/systemone` (Adobe network/VPN),
  `Authorization: Bearer <personal key from https://genfilm-cava-dev.awesome-sites.corp.adobe.com/jam/keys>`.
  The `/jam` URL itself is the demo + key page behind IMS sign-in, not the API.
- Same request/response as TypeSafe System One; send only `state` + `questions` (other fields → 422).
- Limits: 255 options, 10 levels, 32,768-token prompt per question, 256 questions/request, 600 rpm/key,
  16 running/person. `X-Jam-Priority: low` for batch; `X-Request-ID` on every response.

## AEM Edge Functions (Early Access)
- `aio aem edge-functions setup|build|deploy`; `edgeFunctions.yaml` via Cloud Manager config
  pipeline; 3 functions per EDS implementation; 120 s wall time; 32 backend requests.
- Entry-point signature and secret access: not confirmed — check the generated scaffold.

## Project-specific findings
- Verified 2026-12-11: `detect-eds.mjs --online` confirms DA content source
  `https://content.da.live/sanyasandal/littlewolf/`. Main preview and live roots return HTTP 200.
  The user selected the main preview origin and scope `/`.
- This is a local-only, uncommitted trial. No DA writes, publishing, pushes, PRs or remote
  configuration changes. Existing `content/` is not used or changed.
- Local code: `http://localhost:3003`; JAM service: `http://localhost:8789/instinct`.
  Both bind only to `127.0.0.1`. Mode A, local file pack, panel-triggered runs disabled,
  text prefilling disabled. Sidekick configuration is unchanged.
- AEM CLI 16.22.33 automatically prioritizes an existing `content/` directory, even with
  `--url`. The session's `files/serve-preview.mjs` directly launches the installed
  `HelixProject` from a symlink-only code mount without `content/`. This serves current
  worktree modules against real main-preview HTML, not a copied content snapshot.
- The session's `files/with-jam.mjs` reads only the existing `JAM_API_KEY` from the toolkit's
  private environment file, passes it process-locally, and never writes or prints it.
  Real System One contract checked: response model `Qwen/Qwen3.6-27B`, 1871 ms for the initial
  two-option request. The endpoint controls the deployed model; its revision is not pinned.
- `/query-index.json` returns 404; the real link crawl discovered 42 pages. Independent
  validation: 1536 controls, 106 visitor-only controls, 42 newsletter forms, 155 effective
  opener probes, zero no-effect controls. Remaining unknown-clickable listings are the
  deliberately ignored closed drawer and its duplicate links, not unmodeled interactions.
- Read header, product, slideshow, widget, embed and consent implementations. Shopify cart
  navigation and newsletter submission remain visitor-only. Cross-origin embedded apps
  (including maps and external application forms) are not scanned internally.
- The exact dynamic import at the end of `loadLazy()` was shown and explicitly approved.
  Real browser checks run without CSP bypass confirm Pilot loads under the site's CSP.
  Desktop and mobile verify drawer yield/return, Escape cancellation, on-screen panel bounds,
  no cart clicks or newsletter submits, and a declined off-site confirmation.
- Local toolkit corrections: URL-safe CLI entrypoints for paths containing spaces; actual HTTP
  destination loads before Test Drive success; overlay yield with resize, class/dynamic DOM and
  transition changes; loopback service binding; probes observe carousel selection changes and
  skip already-selected options. Regression fixtures are wiring tests, not trial model evidence.
- Personas approved separately before baseline: mobile home brewer, desktop recurring delivery,
  mobile cafe visitor, desktop cafe owner seeking bulk information; one run each.
- `npm run lint`, `npm run instinct:test` (34 tests), and
  `npm run --prefix instinct test:browser` (11 tests) pass. Dependencies were restored after
  the initial lint command found eslint missing. Existing stylelint dependencies warn that
  Node 24.11.0 is below their supported engine range; both linters completed successfully.
- Real JAM Pilot smoke reached subscriptions on desktop and cafe locations on mobile with
  reduced motion. Close, scroll and stop used zero model calls. Microphone recognition still
  needs a human Chrome check; browser cloud recognition may transmit audio to its vendor.
- Synthetic visitors are a signal, not proof. Four single runs cannot establish a success rate
  or demonstrate improvements, and no before/after comparison has been requested.
- Initial approved real-JAM baseline saved at
  `instinct/.out/test-drive/baselines/baseline.json`; readable local panel:
  `http://localhost:3003/tools/instinct/test-drive.html`. All four personas reached their
  informational destination in their single run: coffee 1 step, recurring delivery 1 step,
  cafe visit 3 steps (via About Us and the menu), bulk purchase information 1 step.
  Six real model calls, zero cache hits. This is a local baseline, not a production evaluation.
- The baseline's axe audit flags serious contrast problems on all visited pages and six
  critical `aria-required-attr` plus six serious `nested-interactive` violations on Wholesale.
  These findings are not fixed or treated as a clean accessibility result.
- User additionally requested cart and quantity examples. Initial Pilot testing exposed that
  visitor-only controls were excluded from model choices, so the model highlighted the coffee
  heading instead of handing over. Current-page visitor-only controls are now offered as
  explicit focus-only destinations. A general planner guard prevents activation for every
  visitor-only kind, including links. Personas still never select visitor-only controls.
- Real JAM assertions on desktop and mobile now confirm "add this coffee to cart" produces
  `your-turn`, focuses the actual Add to cart button, and causes zero cart clicks or submits.
  "increase quantity by 1" returns `none`: there is no EDS quantity control and the preview's
  `/cart` returns 404. Commerce lives on Shopify; this trial does not mutate its cart.
  No quantity widget, fake success result, or cross-origin cart integration was invented.

## Web Speech API (https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)
- verified: <date>
- `SpeechRecognition` / `webkitSpeechRecognition`; on-device recognition with
  `recognition.processLocally = true` where supported, after `SpeechRecognition.available()`
  (and `install()` for the language pack); availability/install may be restricted by the
  `on-device-speech-recognition` Permissions Policy. Without on-device support Chrome sends audio
  to its cloud recognizer: say so in the privacy notice.

## Sidekick palette plugin (https://www.aem.live/developer/sidekick-development)
- verified: <date>
- Plugins live in `tools/sidekick/config.json` or the config service. A palette plugin has
  `url`, `isPalette: true`, optional `paletteRect`; `passReferrer` passes the current page URL
  as `?referrer=`; `environments` limits where it shows.
