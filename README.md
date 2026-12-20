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

The lead owns the design and release. The artwork teammate created the two invoice proofs. A separate verifier tests the built site. The hero demonstrates a review comment reaching the invoice check. Its entrance begins with only the source dot. The moving dot draws the dotted path and becomes its endpoint before the ticket opens. Visitors can read the payment retry, log redaction and human review examples by scrolling. Enquiry services are deferred by request. The shared rules are in [AGENTS.md](AGENTS.md).

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page sections, Fieldguide case study, founders, and field note entry |
| `src/components/` | Brand header, inline system stages, invoice proof, and executable code comparison |
| `src/components/UseCases.jsx`, `HumanReview.jsx` | Illustrated billing and privacy rules and a comparison of code checks with team decisions |
| `src/gate.js` | Sample code revisions, fixed inputs, expected outputs, and deterministic check |
| `src/links.js` | Navigation and the Fieldguide report |
| `src/styles.css` | Tailwind theme, type scale, responsive layouts, focus indicators, and reduced motion |
| `src/assets/mark.svg` | Rail Labs monogram with parallel rails at the junction |
| `src/components/ReviewExample.jsx` | Hero review comment, measured outputs and merge verdicts |
| `src/components/ExportProof.jsx` | Side-by-side invoice photographs and values in the field note |
| `public/art/` | Original and corrected invoice proofs viewed through a printer's loupe |
| `.github/workflows/pages.yml` | Manually dispatched build, tests, and Pages deployment |

The site uses self-hosted Instrument Serif for display and Instrument Sans for reading, Lucide icons, and Tailwind's Vite integration. The libraries and fonts require no paid runtime services. Runtime and font notices ship in `public/licenses/`. The field note and invoice verifier are editorial examples. Fieldguide observed a 40% increase in total merged pull requests during Forge’s first quarter. This corrects the previous per-engineer figure. [Fieldguide engineering story](https://www.fieldguide.com/blog/forge)

## Verify the visitor path

1. Open the home page at desktop and phone widths. Read the review comment and compare its two outcomes without selecting anything. Confirm the requested date format and merge verdicts are visible.
2. Scroll through System. Each stage includes its explanation and concrete invoice example. Use cases shows two attempts with one charge and redaction of an email address in a log. The case study names Fieldguide’s internal platform, the total pull request metric and its timeframe.
3. Continue to the date check. The table must show two expected values and the outputs of both revisions. The original passes zero of two cases. The correction passes both, including the UTC year boundary. Both implementations appear directly below.
4. Read the field note and compare its two captioned photographs inline. Read both decision examples in Human review. Check that the header shows only the Rail Labs home link on desktop and phone. Test the footer section links and Fieldguide report with keyboard and touch.
5. Reload the root URL to see the hero entrance. Check the source dot alone, the moving dot with its emerging trail, then the ticket opening at the endpoint. On a phone, follow the connector down into the ticket. Scrolling should not replay it. With reduced motion the full example appears immediately.
6. Repeat with reduced motion and at narrow widths. No part of the demonstration should require a button, hover, timer, disclosure, tab switch, or horizontal swipe.

## Release verification

The preceding copy edit shortened the hero, system examples, verifier introduction, field note and company summary. Rendered main content went from 338 words to 273. Both unit tests and the production build passed. The lead checked the scroll-only reading path at ten widths from 280 to 1440 px.

Both self-hosted typefaces loaded. The hero showed the rule and both merge verdicts. The displayed dates, pass counts and code agreed with the tested revisions.

The independent verifier checked the corrected Fieldguide wording and layout at five widths. With both new sections in place, the lead verified the scroll-only path at ten widths and fresh visits to `/#use-cases`, `/#human-review` and `/#results` on desktop and phone. Initial fragment navigation runs after React mounts the sections.

Independent desktop and phone checks passed for the two new sections, header and footer navigation, and all three direct links. The subsequent heading cleanup removes redundant captions from the hero, system stages, use cases, date check, field note and company section. Founder roles follow the names.

Independent Chromium checks covered 14 widths from 280 to 1920 px. The review comment and both verdicts fit the first view at 390×844 and 1440×900. At 280×653 the final verdict took a short scroll. Keyboard navigation, mobile focus return and section links passed. Axe found zero automated violations across ten page and menu states.

## Release and recovery

The private ChatGPT Site publishes the static build declared in `.openai/hosting.json`. For this host, package the selected source revision and matching `dist/` with the Sites workflow, then verify the deployed version. The private link requires the owner's ChatGPT account.

GitHub Pages also hosts the repository build under the account's inherited domain. The domain currently serves HTTP and presents a mismatched certificate over HTTPS. Use the private preview for HTTPS review.

A source push and a Pages deployment are separate operations. To publish the current main branch:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the run using `gh run watch RUN_ID --exit-status`. Check the exact deployed revision and exercise the visitor path on the released build. To roll back, revert the release changes on main and publish that revision again. Asset URLs are relative to the project path.
