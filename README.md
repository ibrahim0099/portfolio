# ibrahimramzan.com

Personal site of Ibrahim Ramzan, AI consultant and builder. One page, built with React 19, TypeScript, Vite and Tailwind CSS v4, hosted on Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

`npm run build` also pre-renders the page to static HTML (`scripts/prerender.mjs`), so the content is in `dist/index.html` before any JavaScript runs.

## Where things live

| File | What it holds |
|---|---|
| `src/content.ts` | All page copy, the booking link, product links and social links |
| `src/images.ts` | Image imports, sizes and alt text |
| `src/assets/images/` | WebP web copies of the photos |
| `src/components/` | Header and page sections |
| `index.html` | Page title, description, share tags and structured data |
| `public/` | Share image (`og.jpg`), icons, font, `robots.txt`, `sitemap.xml` |

## Search engines and AI assistants

- `public/robots.txt` lets every crawler in, and names the AI ones (ChatGPT, Claude, Perplexity, Google, Bing, Apple and others).
- `src/site-data.ts` builds three things from the page copy at build time, so they always match the page:
  the JSON-LD structured data in `index.html`, `/llms.txt` (a Markdown summary for AI assistants) and `/sitemap.xml`.
- `public/site.webmanifest`, the icons and `public/404.html` are static.

## Community link

`COMMUNITY_URL` in `src/content.ts` holds the address of the free Skool community. While it is empty,
every "Join the free community" button shows "Opening soon" and cannot be clicked. Paste the Skool
address there when the group opens and every button becomes a link.

## Photos of me at work

`workingPhotos` in `src/content.ts` takes up to three real photos of Ibrahim building, explaining or
recording. Add each file to `src/images.ts` first, then list it with a caption. Nothing shows while the
list is empty. Never use stock or AI-made photos.

## Videos section

The Videos section is built but stays hidden until `videos` in `src/content.ts` has at least three entries:

```ts
export const videos = [
  { id: "YOUTUBE_VIDEO_ID", title: "Video title" },
  // ...
];
```

## Licence

Code: MIT (see `LICENSE`). Photos and text are © Ibrahim Ramzan and are not covered by the MIT licence. Inter font: SIL Open Font License (`public/fonts/Inter-LICENSE.txt`).
