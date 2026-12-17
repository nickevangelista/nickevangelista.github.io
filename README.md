# Nícolas Evangelista — Portfolio ("The Path")

A static portfolio site built with [Astro](https://astro.build/) and strict TypeScript. Scrolling down climbs the mountain from Base (`0 m`) through Camp I (`1,000 m`), Camp II (`2,300 m`), Camp III (`3,200 m`), to the Summit (`3,776 m`).

## Commands

```bash
npm install      # install dependencies
npm run dev      # start local dev server
npm run build    # build static production output into dist/
npm run preview  # preview the production build locally
npm run check    # run Astro and TypeScript type-checking
npm run fuji     # regenerate the 4 ASCII mountain layers deterministically
```

## Editing Content

All copy, facets, languages, timeline steps, project artifacts, and contact links live in [`src/data/profile.ts`](src/data/profile.ts). Components only render data from that module.

## Regenerating the ASCII Mountain

Run `npm run fuji` to run [`scripts/fuji.py`](scripts/fuji.py) (requires Python 3). It deterministically writes `rock.txt`, `edge.txt`, `snow.txt`, and `path.txt` into `src/assets/ascii/`.

## Résumé PDF

Links to the résumé point to `/resume.pdf`. Place your PDF file at `public/resume.pdf` so Astro copies it to the root of `dist/` on build.

## Typing Rhythm (`TODO(you)`)

Both typewriter effects (the hero date and the Summit ASCII letter) read their per-character delay from `typingDelay(prev, next, endOfLine)` in [`src/scripts/typewriter.ts`](src/scripts/typewriter.ts). It currently returns a constant `70` ms stub — look for the `// TODO(you): shape the typing rhythm` comment to customize pauses after punctuation, line ends, and runs of spaces.

## Deploying

`npm run build` outputs a purely static site to `dist/` with self-hosted `@fontsource` fonts and no runtime backend. Deploy `dist/` to any static host (Cloudflare Pages, Vercel, Netlify, GitHub Pages, or S3/nginx).
