# Garage Variante

Source code for [garagevariante.com](https://garagevariante.com): Australian and global new car sales data, EV vs combustion trends, and new car releases.

Built with [Astro](https://astro.build) and hosted on Cloudflare Pages. Every change pushed to `main` rebuilds the live site.

## Monthly update (about 10 minutes)

1. Open `src/data/au-bev-share.json` and add the new month at the bottom, e.g.
   `{ "month": "2026-12", "bevShare": 25.1, "vfactsTotal": 98000, "lastYearShare": 9.4 }`
   - `bevShare`: battery EV share from all sources, from the FCAI release
   - `vfactsTotal`: the VFACTS total (use `null` if not known)
   - `lastYearShare`: same month last year (optional)
2. Add the month's report as a new file in `src/pages/reports/`, copying `november-2026.md`.
3. Commit. The charts, home page and tracker update automatically.

## Other files you will edit

| File | What it controls |
| --- | --- |
| `src/config.ts` | Site name, email, ads on/off, chart sponsor |
| `src/data/releases.json` | The new releases table |
| `src/data/world.json` | The world tracker |
| `src/components/Signup.astro` | Newsletter signup (paste the Buttondown/Beehiiv form URL) |

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`
