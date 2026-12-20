# Plover Labs

An independent frontend concept for Plover Labs. Enterprise engineering teams can explore how code reviews become merge checks, try a sample pull request, read the Fieldguide result, and contact Plover through its published email address.

[Private HTTPS preview](https://plover-labs-flight-preview.smrutiparhi81.chatgpt.site)

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check the sample verifier and serve the production bundle, run these commands.

```sh
npm test
npm run build
npm run preview
```

## Scope and handoff

The first task was to verify the company, audience, product claims, and contact route against Plover's public records. Sarvam's product demonstrations and Niera's direct navigation informed the layout. The build covers the public frontend, a browser-only example, independent review, and hosted project previews.

The expected benefit is that a visitor can understand what Plover checks and see the outcome before contacting the team. Verify this by following the visitor path below. No conversion or revenue uplift has been measured.

The lead owns implementation and release. The Flight artwork session produced both responsive hero compositions. The Independent frontend QA session reviews the rendered site and reports issues to the lead. The shared working rules are in [AGENTS.md](AGENTS.md).

## Where things live

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page, customer evidence, founder profiles, and contact triggers |
| `src/components/` | Navigation, contact dialog, four system stages, and interactive verifier |
| `src/gate.js` | Sample invoice-date revisions, fixed inputs, expected outputs, and deterministic check |
| `src/links.js` | Official external destinations and site navigation |
| `src/styles.css` | Tailwind theme tokens, responsive layouts, interaction states, and reduced motion |
| `public/art/` | Desktop and phone WebP editions of the plover engraving |
| `.github/workflows/pages.yml` | Manual build, test, and deployment to the repository's Pages environment |

The type system pairs self-hosted Public Sans headings with DM Sans text. Shared color tokens define paper, ink, rules, and action states. Lucide supplies functional icons. React manages selection, mobile navigation, and the native contact dialog. Tailwind compiles through Vite. These libraries require no paid accounts or runtime services. Runtime and font notices ship in `public/licenses/`.

## Verify the visitor path

1. Open the site at desktop, tablet, and phone widths. Check heading readability, art framing, and the mobile menu. Use Tab to follow navigation and Escape to close the menu.
2. Choose **Explore the system**. Select each stage and check its description, example inputs, and output.
3. In the invoice example, run the initial change. Both dates must fail. Choose the revised change and rerun. Both dates must pass, including the input that crosses into a new UTC year. Switching revisions clears the previous outcome.
4. Check the customer story, essay, founders, and careers links. The claims come from public reporting. The invoice scenario is illustrative.
5. Open **Talk to the team**. Check the email draft destination, copy the address, and close with Escape. Focus returns to the opening button. The visitor's email app handles sending.
6. With reduced motion enabled, repeat section navigation and stage selection. All content and controls should work with animation disabled.

## Publish and recover

The private ChatGPT Site uses the static build declared in `.openai/hosting.json`. GitHub Pages also hosts this project under the account’s inherited domain. The custom domain currently serves the project over HTTP and has a certificate mismatch over HTTPS. Use the private preview for HTTPS review.

Source pushes and releases are separate operations. With GitHub Pages set to GitHub Actions, release the current main branch using:

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

Watch the returned run with `gh run watch RUN_ID --exit-status`, then exercise the visitor path on the preview URL. For a rollback, revert the release changes on main and dispatch the workflow again. The preview uses repository-relative asset URLs and asks search engines to skip indexing.

## Sources and credits

- Company, founders, YC backing, customers, and the one-quarter Fieldguide result. [YC profile](https://www.ycombinator.com/companies/plover-labs)
- System stages, brand marks, official email, and writing. [Plover Labs](https://ploverlabs.ai/) · [Earned autonomy](https://ploverlabs.ai/writing/earned-autonomy) · [Contact](https://ploverlabs.ai/contact)
- Customer account of engineering work at Fieldguide. [Fieldguide Forge](https://www.fieldguide.com/blog/forge)
- The hero adapts Robert Havell's 1834 *Kildeer Plover*, after John James Audubon, with teal ink, a trailing flock, and coastal contours. The National Gallery of Art scan is CC0. The essay cover is an original drawing of airflow. [Engraving and license](https://commons.wikimedia.org/wiki/File:Robert_Havell_after_John_James_Audubon,_Kildeer_Plover,_1834,_NGA_32363.jpg)
