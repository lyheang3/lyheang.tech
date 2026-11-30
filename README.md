# Leng Lyheang

A compact personal site for Leng Lyheang, a software engineering student in Phnom Penh. The page stays dark: a mouse-reactive grid, a short list of work, study, skills, and a monochrome map of places visited.

## Run locally

```bash
npm install
npm run dev
```

The dev server starts at [http://127.0.0.1:4327](http://127.0.0.1:4327).

## Update the site

Edit [`src/content/portfolio.ts`](src/content/portfolio.ts). Projects, study, skills, and profile links live there.

- Clear a link’s `href` to hide it.
- Skill segments are a relative visual weight, not a measured score. Do not present them as percentages.
- Travel markers are in [`src/content/worldMap.ts`](src/content/worldMap.ts). Country shapes come from Natural Earth 50m, which is in the public domain.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Typecheck and production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run oxlint |

## Deploy

No environment variables or backend are required.

**Vercel:** import the repository. Framework preset Vite. Build command `npm run build`. Output directory `dist`.

**Cloudflare Pages:** same build command and output directory. `public/_headers` adds a few basic response headers.

When the site has a public URL, add it to the Open Graph tags in `index.html`.
