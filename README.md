# Engineering portfolio

A static Astro portfolio for a Java backend engineer and technical lead. It builds to GitHub Pages and supports repository path prefixes.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run check` and `npm run build` before reviewing changes. `npm run build` generates the static site and built-in static search index in `dist`. For a local Pages style build, set `PORTFOLIO_SITE` and `PORTFOLIO_BASE`, then run `npm run preview`.

Personal details live in `src/config/profile.ts`. Projects and articles use validated collections under `src/content`. See the [content guide](docs/CONTENT_AUTHORING_GUIDE.md), [architecture](docs/ARCHITECTURE.md), and [deployment guide](docs/DEPLOYMENT_GUIDE.md).

## Current content status

The profile uses the supplied @we13ailab handle, 15+ years of backend experience, and organization names/logos. Role titles, dates, résumé, and contact details remain placeholders for the final personalization phase. Four sibling repositories have evidence-based portfolio pages; future concepts remain marked planned. Example articles are explicitly labeled for review.

## Review checklist

Run `ASTRO_TELEMETRY_DISABLED=1 npm run dev` and open `http://localhost:4321/`. Review the home page and each section from the navigation. Open Projects and confirm each page says Planned. Open Search and try `example` or `Java`. Check `/rss.xml` and `/sitemap-index.xml`. Open a published article to check its table of contents, reading time, copy buttons and related links. Switch themes and reload to check persistence. Check keyboard navigation with Tab and activate links and controls with Enter or Space. Resize the browser to mobile width and check that navigation wraps without horizontal page overflow.

For a project site, use `PORTFOLIO_SITE=https://YOUR-USERNAME.github.io PORTFOLIO_BASE=/REPOSITORY-NAME npm run build:pages`. For a user site whose repository is named `YOUR-USERNAME.github.io`, use `PORTFOLIO_SITE=https://YOUR-USERNAME.github.io PORTFOLIO_BASE=/ npm run build:pages`.
