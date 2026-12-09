# Follio — React Portfolio Concept

A single-page portfolio UI originally built by Ali Ahtisham as a bootcamp project. This edition preserves the original palette, illustrations and section layout, with working section navigation, subtle motion and a reorganised source tree.

The designer profile, projects, testimonials and contact details are illustrative. The contact inputs are part of the UI demo and do not send messages.

## Run locally

Use Node.js 22 and Yarn Classic (1.22.22) from the repository root.

```bash
corepack yarn install --frozen-lockfile
corepack yarn start
```

Open http://localhost:3000. Run `corepack yarn build` to generate the static site in `build/`.

## Source layout

- `src/App.jsx` assembles the portfolio sections.
- `src/sections/` contains one folder per section, with its own component and styles.
- `src/assets/` holds the bundled artwork.
- `src/styles/polish.css` defines shared interaction styles and respects reduced-motion preferences.

## Publish on GitHub Pages

Push the source to a GitHub repository named `ali-portfolio` on branch `main`. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Then open **Actions → Deploy portfolio to GitHub Pages** and run the workflow if it has not started. The deployment job publishes the URL. The build uses relative asset URLs so it can run under a repository subpath.
