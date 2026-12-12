# Oak City Church

Static multi-page site for Oak City Church in Blacktown. It is a Vite + React single-page app with a real URL per page, built for the shared `projects.samhenry.tech` S3 bucket.

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes `dist/` and copies `index.html` to each route so refreshes work on static hosting.

## Colour

From the Oak City board:

- **Primary — Oak** `#987850`. Logo gold. Buttons, frames, labels.
- **Secondary — Leaf** `#6BB762`. Kids and growth. Text on it uses a darker green so it stays readable.
- **Accent — Electric Rose** `#EF27A6`. Focus rings and the open menu. Kept small on purpose.
- **Neutrals.** Warm black `#161410` and cream `#FBF7F0`.

## Type

Titles are set in Hemisphers Script (the face on the brand board; often written Hemisphere Script). Poppins is the text face.

Hemisphers Script is a commercial font. This repo does not include the font file. Allison, an open-source script, is the stand-in. To use the brand face, add a webfont you have a licence for at `public/fonts/HemisphersScript.woff2`. The `@font-face` rule in `src/styles.css` already points at that path.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, the same S3 upload used by the other static sites in this org:

- bucket `projects.samhenry.tech`
- folder `oak-city-website`
- region `ap-southeast-2`
- role `arn:aws:iam::904581404707:role/deploy-role`
- CloudFront invalidation via `SAMHENRY_TECH_CLOUDFRONT_DISTRIBUTION_ID`

**Prerequisites for a green deploy**

1. **IAM** — `deploy-role` trust must allow this repo’s OIDC `sub`. Repositories created after 15 July 2026 send an ID-based subject (`repo:samhenry-tech@256795958/oak-city-website@1477082887:…`), which does **not** match `repo:samhenry-tech/*`. Add `repo:samhenry-tech@256795958/*` under `StringLike` on `token.actions.githubusercontent.com:sub` (or a dedicated pattern for this repo).
2. **GitHub** — grant the org secret `SAMHENRY_TECH_CLOUDFRONT_DISTRIBUTION_ID` to this repository (the repo has no repo-level secrets).

The built app expects to be served from the host root (for example `https://oak-city-website.samhenry.tech/`), matching the other projects that map a hostname onto the repo folder.
