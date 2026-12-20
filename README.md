# Rail Labs

A responsive React and Tailwind frontend for Rail Labs. Engineering teams can explore how code reviews become merge checks, run both revisions of a sample pull request, and read a field note on selecting checks.

[Private HTTPS preview](https://rail-labs.smrutiparhi81.chatgpt.site)

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To test the verifier and serve the production build, run these commands.

```sh
npm test
npm run build
npm run preview
```

## Developer handoff

The lead owns the frontend, integration, and release. Separate visible teammates own brand artwork and independent verification. The first task was to check the product's engineering workflow and public case study. The main visitor task is to distinguish a change the gate blocks from one it clears. The browser example makes that distinction measurable with two fixed test inputs. Enquiry services are deferred by request. The shared rules are in [AGENTS.md](AGENTS.md).

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page sections, customer evidence, founders, and field note entry |
| `src/components/` | Responsive navigation, system stages, interactive verifier, and reading dialog |
| `src/gate.js` | Sample code revisions, fixed inputs, expected outputs, and deterministic check |
| `src/links.js` | Navigation and the external customer story |
| `src/styles.css` | Tailwind theme, type scale, responsive layouts, focus indicators, and reduced motion |
| `src/assets/mark.svg` | Rail Labs monogram with parallel rails at the junction |
| `src/components/ExportProof.jsx` | Invoice proof comparison and the result of checking the selected code revision |
| `public/art/` | Original and corrected invoice proofs viewed through a printer's loupe |
| `.github/workflows/pages.yml` | Manually dispatched build, tests, and Pages deployment |

The site uses self-hosted Public Sans and DM Sans, Lucide icons, and Tailwind's Vite integration. The libraries and fonts require no paid runtime services. Runtime and font notices ship in `public/licenses/`. The field note and invoice verifier are editorial examples. The customer result is reported as a relative change over one quarter. [Fieldguide engineering story](https://www.fieldguide.com/blog/forge)

## Verify the visitor path

1. Read the initial hero proof. The original export should show `3/8/2026`, the expected value `2026-03-08`, and **Merge blocked**. Choose **Corrected** to see the revised proof and **Ready to merge**. Tab to the revision controls and switch with the arrow keys. Follow **Try the verifier** and check that it shows the selected revision.
2. Choose **Explore the system**. Hover over each stage or Tab through the four buttons. Its description opens and the worked example updates. Move the pointer away or press Escape to collapse the description. The example stays visible for reading. On touchscreens, tap a stage to open it and tap again to collapse it.
3. In the verifier, select **Initial change** and run the check. Both sample dates must fail. Select **Revised change** and rerun. Both must pass, including the timestamp that crosses into a new UTC year. Switching revisions clears the previous run and updates the hero proof.
4. Check that the customer story and field note links have plain text at rest and an underline on hover. Open the field note, check Escape and close-button focus return, then follow the note's link to the interactive example.
5. Repeat navigation and stage selection with reduced motion enabled. Text, controls, and artwork must fit at narrow widths without horizontal scrolling.

## Release verification

The artwork teammate modeled and rendered the two 1536 × 1200 WebPs (231 KiB combined). The lead connected them to the verifier and checked the production visitor path. Independent Chromium QA passed at eight widths from 280 to 1920 px with mouse and touch emulation. The artwork and selectors stayed in place when switching revisions. Keyboard navigation, shared revision selection, stale-result clearing, System hover, text links, and the field note passed. An axe scan reported zero automated violations across 11 states. Both date-check unit tests passed.

## Release and recovery

The private ChatGPT Site publishes the static build declared in `.openai/hosting.json`. For this host, package the selected source revision and matching `dist/` with the Sites workflow, then verify the deployed version. The private link requires the owner's ChatGPT account.

GitHub Pages also hosts the repository build under the account's inherited domain. The domain currently serves HTTP and presents a mismatched certificate over HTTPS. Use the private preview for HTTPS review.

A source push and a Pages deployment are separate operations. To publish the current main branch:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the run using `gh run watch RUN_ID --exit-status`. Check the exact deployed revision and exercise the visitor path on the released build. To roll back, revert the release changes on main and publish that revision again. Asset URLs are relative to the project path.
