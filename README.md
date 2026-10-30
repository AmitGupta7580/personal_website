# Amit Gupta — Personal Website

A responsive personal portfolio built with React and Vite. The homepage hero
uses the supplied background photo in `public/images/hero-background.jpg`.

## Structure

- `src/App.jsx` composes the portfolio sections.
- `src/sections/` contains one React component and stylesheet per section.
- `src/components/` contains shared presentation components.
- `public/images/` contains the homepage background image.

## Run locally

```sh
npm install
npm run dev
```

## Build and lint

```sh
npm run build
npm run lint
```

## Deploy to Vercel

This is a static Vite site. Vercel is configured in `vercel.json` to install
with `npm ci`, build with `npm run build`, and serve the `dist` directory.

1. Publish **this `personal_website` folder only** to a GitHub repository. The
   parent folder contains resume PDFs that are not needed to deploy the site.
2. Sign in at [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository containing this folder.
4. If the repository root is this folder, keep the Root Directory as `./`.
   If you placed it inside a larger repository, set Root Directory to
   `personal_website`.
5. Confirm the detected framework is **Vite**, then choose **Deploy**. The
   build command is `npm run build` and the output directory is `dist`.
6. When deployment finishes, open the generated `*.vercel.app` URL to check
   the live site.

Future commits pushed to the connected GitHub branch will trigger new
deployments automatically.
