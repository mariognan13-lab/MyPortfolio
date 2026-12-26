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

Netlify uses the build and publishing settings in `netlify.toml`.

## Selected work

- [Traffic IQ](https://github.com/mariognan13-lab/fsd_project) combines routing, traffic conditions and nearby places.
- [Rice Yield Predictor](https://github.com/mariognan13-lab/Rice-yield-predictor) compares nine regression models and supports [single-field and batch predictions](https://rice-yield-predictor-lets-go.streamlit.app/).
- [CrimeAlert Pulse](https://github.com/mariognan13-lab/Capstone-project) demonstrates incident reporting with browser media capture.

## Maintaining the site

Edit `src/data.ts` for links, project descriptions, skills, education and credentials. Each project uses an original illustration at `public/projects/<id>.webp`. Keep IDs stable for bookmarked links and the interactive skills map. Update `public/resume.pdf` separately when changing résumé content.

Use Ctrl+K or Cmd+K to search projects and credentials. The theme preference is saved locally. The contact form opens a mail draft in the visitor’s email client.

## Design references

The portrait layout and project grid draw on [Shadcn Studio’s hero](https://21st.dev/@clevision/components/shadcn-studio-hero-section-44) and [Ravi Katiyar’s project card](https://21st.dev/@ravikatiyar162/components/project-card) on 21st.dev. The badge uses CSS and pointer events. Inter, Space Grotesk and JetBrains Mono are served locally through Fontsource.
