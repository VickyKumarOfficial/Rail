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

The lead owns the scroll-only reading path and release. The artwork teammate created the two invoice proofs. A separate verifier tests the built site. The first task was to locate content that still changed only on selection. Acceptance requires both photographs, every stage example, both implementations and their test results to be visible using ordinary vertical scrolling. Enquiry services are deferred by request. The shared rules are in [AGENTS.md](AGENTS.md).

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page sections, customer evidence, founders, and field note entry |
| `src/components/` | Responsive navigation, inline system stages, invoice proof, and executable code comparison |
| `src/gate.js` | Sample code revisions, fixed inputs, expected outputs, and deterministic check |
| `src/links.js` | Navigation and the external customer story |
| `src/styles.css` | Tailwind theme, type scale, responsive layouts, focus indicators, and reduced motion |
| `src/assets/mark.svg` | Rail Labs monogram with parallel rails at the junction |
| `src/components/ExportProof.jsx` | Side-by-side invoice photographs, values and computed verdicts |
| `public/art/` | Original and corrected invoice proofs viewed through a printer's loupe |
| `.github/workflows/pages.yml` | Manually dispatched build, tests, and Pages deployment |

The site uses self-hosted Public Sans and DM Sans, Lucide icons, and Tailwind's Vite integration. The libraries and fonts require no paid runtime services. Runtime and font notices ship in `public/licenses/`. The field note and invoice verifier are editorial examples. The customer result is reported as a relative change over one quarter. [Fieldguide engineering story](https://www.fieldguide.com/blog/forge)

## Verify the visitor path

1. Open the home page at desktop and phone widths. The same review comment should sit above two photographs. Inspect both dates, the blocked change, and the passing fix without selecting anything.
2. Scroll through System. Each stage includes its explanation and concrete invoice example. The customer result gives the per-engineer metric and timeframe.
3. Continue to the date check. The table must show two expected values and the outputs of both revisions. The original passes zero of two cases. The correction passes both, including the UTC year boundary. Both implementations appear directly below.
4. Read the field note inline. Test the header and footer section links, the external customer story, and mobile menu navigation with keyboard and touch.
5. Repeat with reduced motion and at narrow widths. No part of the demonstration should require a button, hover, timer, disclosure, tab switch, or horizontal swipe.

## Release verification

The lead checked the production reading path at eight widths from 280 to 1440 px. Both photographs loaded and remained visible together. The displayed date values, pass counts and code agreed with the tested revisions. Both unit tests and the production build passed.

An independent verifier read the page using scrolling alone on desktop, narrow and standard portrait phones, and a landscape phone in Chromium. Keyboard focus, mobile navigation, section links and overflow checks passed at eight widths. Axe reported zero automated violations across ten page and menu states.

## Release and recovery

The private ChatGPT Site publishes the static build declared in `.openai/hosting.json`. For this host, package the selected source revision and matching `dist/` with the Sites workflow, then verify the deployed version. The private link requires the owner's ChatGPT account.

GitHub Pages also hosts the repository build under the account's inherited domain. The domain currently serves HTTP and presents a mismatched certificate over HTTPS. Use the private preview for HTTPS review.

A source push and a Pages deployment are separate operations. To publish the current main branch:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the run using `gh run watch RUN_ID --exit-status`. Check the exact deployed revision and exercise the visitor path on the released build. To roll back, revert the release changes on main and publish that revision again. Asset URLs are relative to the project path.
