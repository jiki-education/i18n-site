# Jiki i18n Site - Agent Instructions

The translation review site that used to be served at i18n.jiki.io has closed. The domain now redirects every request to https://jiki.io.

`worker/redirect.js` is the whole deployed Worker. `wrangler.jsonc` binds it to the `i18n.jiki.io` custom domain. Pushing to `main` deploys it through GitHub Actions (`pnpm run deploy`, which is `wrangler deploy`).

The old Astro site's source is still in the repo, but nothing builds or deploys it. Glossaries are now published as secret gists by the translator repo.
