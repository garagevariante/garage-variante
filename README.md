# Garage Variante

Source code for [garagevariante.com](https://garagevariante.com): world car news covering new cars, industry, motorsport, performance and sales data.

Built with [Astro](https://astro.build) and hosted on Cloudflare Pages. Every change committed to `main` rebuilds the live site.

## Publish a story (about 15 minutes)

1. Copy any file in `src/pages/news/`, for example `china-ev-sales-november-2026.md`, and give it a new name. The file name becomes the web address.
2. Edit the top section (between the `---` lines):
   - `title`, `description`, `date` (YYYY-MM-DD)
   - `category`: one of `new-cars`, `industry`, `motorsport`, `performance`, `sales-data`
   - `region`: e.g. `Europe`, `China`, `Formula 1` (optional)
   - `take: true` for a story with your own opinion
   - `image` and `imageCredit` (optional): a photo from a maker's or team's media site
3. Write the story below. Link every source.
4. Commit. The newest `take: true` story becomes the home page lead.

## Headlines

Headlines are fetched from the RSS feeds in `src/data/feeds.json` every time the site builds. Only the headline is shown and it links to the original story. To refresh them automatically, set up a Cloudflare Pages deploy hook and call it on a schedule (for example every 2 hours).

## Sales data

| File | What it controls |
| --- | --- |
| `src/data/world.json` | EV share by region (sales data page and home page panel) |
| `src/data/au-bev-share.json` | Australia monthly tracker |

## Settings

`src/config.ts`: site name, email, ads on/off, sales data sponsor.
`src/components/Signup.astro`: paste the newsletter form address.

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: leave blank
- Environment variable: `NODE_VERSION` = `22`
