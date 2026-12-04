# jamesaworo.com

James Aworo's personal website, portfolio, and blog. It is built with Astro and Tailwind CSS and outputs a fully static site.

## Local development

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm start
```

Open `http://localhost:4321`.

## Commands

```bash
npm start      # start the local development server
npm run build  # type-check and create the production build
npm run preview
npm run check
```

## Content

- Blog posts: `src/content/blog/*.md`
- Projects: `src/content/projects/*.md`
- Bookmarks and certificates: `src/assets/json/`

Blog posts with `published: false` are drafts and are excluded from the site and RSS feed. Published posts with a future `publishedAt` date also remain hidden until the site builds on or after that date.

Posts can optionally include a local or remote cover image:

```yaml
coverImage: /images/blog/cover.jpg
coverAlt: A descriptive explanation of the cover image
```

Local cover images belong in `public/images/blog/`. HTTPS bucket or CDN URLs can be used directly instead.

The production output is written to `dist/` and can be deployed to any static hosting provider.
