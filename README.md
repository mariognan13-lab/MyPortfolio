# Mario Seelam — Software Developer

A responsive portfolio and one-page résumé built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

The development server runs at http://localhost:3000. No API keys are required.

- `npm run lint` checks TypeScript.
- `npm run build` creates the static site in `dist/`.
- `npm run preview` serves the production build locally.
- `npm test` runs Chromium interaction and accessibility checks. Install the browser once with `npx playwright install chromium`. The suite starts and stops its own Vite server on port 3178.

The GitHub repository is named `mariognan13-lab.github.io` and publishes at https://mariognan13-lab.github.io/. Vite uses `/` as its base because this repository is served at the domain root.

In the renamed repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The [Pages workflow](.github/workflows/pages.yml) installs dependencies with Node.js 22, checks TypeScript, builds the site, and publishes `dist/` on pushes to `main`. It can also be started manually from the Actions tab.

The résumé, project artwork, local fonts and hash navigation work with this root URL. The contact form opens the visitor’s email app and does not require a server. Netlify remains supported by `netlify.toml`.

## Selected work

- [Traffic IQ](https://github.com/mariognan13-lab/fsd_project) combines routing, traffic conditions and nearby places.
- [Rice Yield Predictor](https://github.com/mariognan13-lab/Rice-yield-predictor) compares nine regression models and supports [single-field and batch predictions](https://rice-yield-predictor-lets-go.streamlit.app/).
- [CrimeAlert Pulse](https://github.com/mariognan13-lab/Capstone-project) demonstrates incident reporting with browser media capture.

## Maintaining the site

Edit `src/data.ts` for links, project descriptions, skills, education and credentials. Each project uses an original illustration at `public/projects/<id>.webp`. Keep IDs stable for bookmarked links and the interactive skills map. Update `public/resume.pdf` separately when changing résumé content.

Use Ctrl+K or Cmd+K to search projects, credentials and skills. Use the up and down arrows to browse results and Enter to follow a result. Skill tags link to topics in `src/knowledge.ts`. When adding a new tag, include it in `skillTopics` there.

The sun/moon button toggles between Light and Dark. Light mode uses a red accent and a red-orange ASCII blaze. Dark mode uses a blue accent and blue ASCII flames. The site starts in dark mode and saves the selected theme locally when storage is available. Background motion runs by default and respects the device’s reduced-motion preference. The contact form opens a mail draft in the visitor’s email client.

## Design references

The portrait layout and project grid draw on [Shadcn Studio’s hero](https://21st.dev/@clevision/components/shadcn-studio-hero-section-44) and [Ravi Katiyar’s project card](https://21st.dev/@ravikatiyar162/components/project-card) on 21st.dev. The badge uses CSS and pointer events. Inter, Space Grotesk and JetBrains Mono are served locally through Fontsource.

The theme switcher uses a single keyboard-accessible sun/moon button in the header.
