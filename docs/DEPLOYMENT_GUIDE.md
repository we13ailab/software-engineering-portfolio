# Deployment

The Pages workflow builds on pushes to main and can also be run manually. Configure the repository to use GitHub Actions as its Pages source. The workflow derives the origin and base path from GitHub context, uploads dist and deploys it.

For local project-site verification, set PORTFOLIO_SITE to `https://YOUR-USERNAME.github.io` and PORTFOLIO_BASE to `/REPOSITORY-NAME`. For a user site whose repository is named `YOUR-USERNAME.github.io`, set PORTFOLIO_BASE to `/`. Run `npm run check`, then `npm run build:pages` and `npm run preview` with the same environment.

Example project-site build:

```sh
PORTFOLIO_SITE=https://YOUR-USERNAME.github.io PORTFOLIO_BASE=/REPOSITORY-NAME npm run build:pages
```

The workflow deploys publicly when enabled in a GitHub repository. The repository owner must enable Pages and decide when to merge or run the workflow. API files in public/api are static examples and are not hosted services.
