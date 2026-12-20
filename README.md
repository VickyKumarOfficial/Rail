# Rail Labs

A responsive React and Tailwind frontend for Rail Labs. Scrolling the homepage explains how a review comment becomes a check for AI-written code. An invoice example shows a blocked change beside its passing fix.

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

The lead owns the scroll-only reading path and release. The artwork teammate created the two invoice proofs. A separate verifier tests the built site. The first task in this iteration was to locate explanations hidden behind buttons or hover. The acceptance check is to read the rule, both outcomes, all four steps, and the customer result using vertical scrolling alone. Enquiry services are deferred by request. The shared rules are in [AGENTS.md](AGENTS.md).

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page sections, customer evidence, founders, and field note entry |
| `src/components/` | Responsive navigation, system stages, interactive verifier, and reading dialog |
| `src/gate.js` | Sample code revisions, fixed inputs, expected outputs, and deterministic check |
| `src/links.js` | Navigation and the external customer story |
| `src/styles.css` | Tailwind theme, type scale, responsive layouts, focus indicators, and reduced motion |
| `src/assets/mark.svg` | Rail Labs monogram with parallel rails at the junction |
| `src/components/ExportProof.jsx` | Two always-visible invoice outcomes and optional controls for inspecting the proof |
| `public/art/` | Original and corrected invoice proofs viewed through a printer's loupe |
| `.github/workflows/pages.yml` | Manually dispatched build, tests, and Pages deployment |

The site uses self-hosted Public Sans and DM Sans, Lucide icons, and Tailwind's Vite integration. The libraries and fonts require no paid runtime services. Runtime and font notices ship in `public/licenses/`. The field note and invoice verifier are editorial examples. The customer result is reported as a relative change over one quarter. [Fieldguide engineering story](https://www.fieldguide.com/blog/forge)

## Verify the visitor path

1. Open the homepage in a fresh tab. Scroll without selecting, hovering, or waiting. Read the team rule, the blocked `3/8/2026` export, and the passing `2026-03-08` fix. Both captions stay on screen together.
2. Continue through System. All four stage summaries appear at rest. Hover or focus a stage to expand its supporting detail and update the invoice example. Moving away or pressing Escape collapses it. On a touchscreen, tap the same stage twice to open and close it.
3. Read the Fieldguide result, including its per-engineer measure and one-quarter timeframe. The technical example follows. The original revision should already show two failed cases, including a UTC year boundary.
4. Select **Corrected** in the technical example. Both cases must pass immediately. Expand **View formatting code** to inspect the implementation. The hero and verifier share the same selected revision. Switching back to the original proof must show the two failed cases again.
5. Repeat with keyboard, touch and reduced motion. Check hover-only link underlines, mobile menu navigation, and field note focus on open and close. All essential copy must fit without horizontal scrolling.

## Release verification

Independent scroll-only checks passed at 280, 390, and 1440 px. Readers could see both invoice decisions together, all four stage summaries, the customer metric, and the executed date checks without activating a control. The lead tested the reading path and optional revision controls at seven widths from 280 to 1440 px. Both unit tests passed, and the production build succeeded.

## Release and recovery

The private ChatGPT Site publishes the static build declared in `.openai/hosting.json`. For this host, package the selected source revision and matching `dist/` with the Sites workflow, then verify the deployed version. The private link requires the owner's ChatGPT account.

GitHub Pages also hosts the repository build under the account's inherited domain. The domain currently serves HTTP and presents a mismatched certificate over HTTPS. Use the private preview for HTTPS review.

A source push and a Pages deployment are separate operations. To publish the current main branch:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the run using `gh run watch RUN_ID --exit-status`. Check the exact deployed revision and exercise the visitor path on the released build. To roll back, revert the release changes on main and publish that revision again. Asset URLs are relative to the project path.
