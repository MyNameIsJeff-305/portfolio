# Michel Garcia Ribalta, portfolio

Personal site built with [Astro](https://astro.build). Static output, no UI framework.

Live: https://mynameisjeffportfolio.netlify.app

## Run it

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # tests for the demo's lead reader
npm run build    # type check + static build in dist/
```

## Where things live

| To change | Edit |
| --- | --- |
| Experience, skills, projects, contact, availability | `src/data/profile.ts` |
| The interactive demo | `src/components/Demo.astro`, `src/scripts/` |
| The tile mosaic | `src/components/Mosaic.astro` |
| Colours and type | `src/styles/global.css` |
| Domain | `site` in `astro.config.mjs` |

`src/data/profile.ts` feeds the home page, `/resume`, `/resume.md`, `/llms.txt` and the structured data, so one edit updates all of them. Set `available: false` there to remove the "Available for hire" badge; also check the first entry in `answers` and the page descriptions.

`public/og.png` is the picture shown when the link is shared. It is a static file, so replace it if the name, title or availability changes.
