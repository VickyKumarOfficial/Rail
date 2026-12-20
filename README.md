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
| `public/art/` | Desktop and mobile rail-junction illustrations |
| `.github/workflows/pages.yml` | Manually dispatched build, tests, and Pages deployment |

The site uses self-hosted Public Sans and DM Sans, Lucide icons, and Tailwind's Vite integration. The libraries and fonts require no paid runtime services. Runtime and font notices ship in `public/licenses/`. The field note and invoice verifier are editorial examples. The customer result is reported as a relative change over one quarter. [Fieldguide engineering story](https://www.fieldguide.com/blog/forge)

## Verify the visitor path

1. Open the site at desktop, tablet, and phone widths. Check the wordmark, rail artwork, first action, and mobile menu. Use Tab to navigate and Escape to close the menu.
2. Choose **Explore the system**. Select each stage and check its description, example inputs, and output.
3. Choose **Try demo**. Run the initial change. Both sample dates must fail. Select the revised change and rerun. Both must pass, including the timestamp that crosses into a new UTC year. Switching revisions clears the result.
4. Open the customer story. Under **Writing**, open the field note. Check Escape and close-button focus return, then follow the note's link to the interactive example.
5. Repeat navigation and stage selection with reduced motion enabled. Text, controls, and artwork must fit at narrow widths without horizontal scrolling.

## Release verification

Independent Chromium QA passed 18 interaction checks. The layout fit 13 viewport widths from 280 to 1920 px. An automated accessibility scan found zero violations across 11 page and dialog states. The lead checked the final railway artwork in the production build at 320, 390, 768, 1024, and 1440 px. The two unit tests cover the failing and passing date revisions.

## Release and recovery

The private ChatGPT Site publishes the static build declared in `.openai/hosting.json`. For this host, package the selected source revision and matching `dist/` with the Sites workflow, then verify the deployed version. The private link requires the owner's ChatGPT account.

GitHub Pages also hosts the repository build under the account's inherited domain. The domain currently serves HTTP and presents a mismatched certificate over HTTPS. Use the private preview for HTTPS review.

A source push and a Pages deployment are separate operations. To publish the current main branch:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the run using `gh run watch RUN_ID --exit-status`. Check the exact deployed revision and exercise the visitor path on the released build. To roll back, revert the release changes on main and publish that revision again. Asset URLs are relative to the project path.
