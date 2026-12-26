# Architecture

Local development requires Node.js and npm. GitHub Actions will use the same Node major as local development. Initial development uses the workspace's Node 24.

| Path | Responsibility |
| --- | --- |
| src/config | Profile details and navigation |
| src/layouts | Page shell and presentation |
| src/pages | Static routes and content entry points |
| src/content | Markdown and MDX entries |
| public | Downloadable assets and generated PlantUML SVGs |
| docs | Engineering documentation |
| .github/workflows | Verification and Pages deployment |

Astro generates static HTML to support GitHub Pages. Content Collections validate metadata at build time. URL construction uses Astro's configured base path so project sites can serve below a repository prefix. PlantUML SVGs are generated outside the site build so the build does not require a diagram server. A static JSON index includes published content and project pages. The search page filters that index in the browser.
