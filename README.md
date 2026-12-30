# Mario Seelam — Software Developer

A responsive portfolio and one-page résumé built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

The development server runs at http://localhost:3000/MyPortfolio/. No API keys are required.

- `npm run lint` checks TypeScript.
- `npm run build` creates the static site in `dist/`.
- `npm run preview` serves the production build locally.
- `npm test` runs Chromium interaction and accessibility checks. Install the browser once with `npx playwright install chromium`. The suite starts and stops its own Vite server on port 3178.

The GitHub repository is [mariognan13-lab/MyPortfolio](https://github.com/mariognan13-lab/MyPortfolio) and publishes at https://mariognan13-lab.github.io/MyPortfolio/. Vite uses `/MyPortfolio/` as its base. Public assets use Vite's base URL so the logo, favicon and résumé load under this path.

In the renamed repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The [Pages workflow](.github/workflows/pages.yml) installs dependencies with Node.js 22, checks TypeScript, builds the site using the base path reported by GitHub Pages, and publishes `dist/` on pushes to `main`. It can also be started manually from the Actions tab.

Open [the HTML deployment guide](docs/github-pages.html) in a browser for step-by-step instructions after renaming the repository, including the local Git remote update, publishing and troubleshooting. Preview a local production build at http://localhost:4173/MyPortfolio/ after running `npm run build` and `npm run preview`.

The contact form opens the visitor’s email app and does not require a server. Netlify remains supported by `netlify.toml`, which overrides the build base to `/` for its domain-root hosting.

## Selected work

- [Traffic IQ](https://github.com/mariognan13-lab/fsd_project) combines routing, traffic conditions and nearby places in a [city travel dashboard](https://trafficiq-web-2d39.onrender.com).
- [Rice Yield Predictor](https://github.com/mariognan13-lab/Rice-yield-predictor) compares nine regression models and supports [single-field and batch predictions](https://rice-yield-predictor-lets-go.streamlit.app/).
- [StartupGen AI](https://github.com/mariognan13-lab/StartUp-GENAI) helps founders [research ideas and generate business plans](https://startup-genai.mariognan13.workers.dev).

## Maintaining the site

Edit `src/data.ts` for links, project descriptions, skills, education and credentials. Each project card flips between a summary with skill tags and project details. Keep IDs stable for bookmarked links and the interactive skills map. To update both résumé downloads, edit `docs/resume.tex` and compile it with `tectonic --outdir public docs/resume.tex`.

Use Ctrl+K or Cmd+K to search projects, credentials and skills. Use the up and down arrows to browse results and Enter to follow a result. Skill tags link to topics in `src/knowledge.ts`. When adding a new tag, include it in `skillTopics` there.

The sun/moon button toggles between Light and Dark. Light mode uses a red accent and a red-orange ASCII blaze. Dark mode uses a blue accent and blue ASCII flames. The site starts in dark mode and saves the selected theme locally when storage is available. Background motion runs by default and respects the device’s reduced-motion preference. The contact form opens a mail draft in the visitor’s email client.

## Design references

The portrait layout and project grid draw on [Shadcn Studio’s hero](https://21st.dev/@clevision/components/shadcn-studio-hero-section-44) and [Ravi Katiyar’s project card](https://21st.dev/@ravikatiyar162/components/project-card) on 21st.dev. The badge uses CSS and pointer events. Inter, Space Grotesk and JetBrains Mono are served locally through Fontsource.

The theme switcher uses a single keyboard-accessible sun/moon button in the header.
