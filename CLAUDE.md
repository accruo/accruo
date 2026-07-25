# CLAUDE.md

## Scope of this repository

This repo is **only the public marketing site** for accruo.dev — the Astro landing
page in `landing/`, plus the license and README.

**This repository is public.** Never add deployment inventories, host names,
credentials, or internal ops notes here.

## The application lives elsewhere

The product itself (app.accruo.dev) is **not in this repo**. It lives in the
private `web-folio` repository — usually checked out as a sibling directory,
`../web-folio`.

| | here | `web-folio` |
|---|---|---|
| contents | Astro landing page | FastAPI backend, React frontend, CLI, Cloudflare Workers |
| deploys to | accruo.dev (Vercel, on push) | app.accruo.dev (Oracle host + Cloudflare) |
| visibility | public, AGPL-3.0 | private |

If a request concerns the app — holdings, transactions, cost basis, accounts,
auth, the API, email delivery — it belongs in `web-folio`, not here. Say so
rather than building a parallel implementation in the landing page.

The two share no code. Design tokens and fonts are duplicated deliberately;
keep them visually in sync by hand, don't introduce a shared package.

## Working in `landing/`

Astro 7, no UI framework, Tailwind is *not* used here. Fonts are self-hosted via
`@fontsource`. Images go through Astro's `sharp` pipeline.

```bash
cd landing
npm run dev      # local dev server
npm run build    # production build — run before committing layout changes
```

Content is bilingual: `src/i18n/` holds the strings, `src/pages/` the English
routes and `src/pages/zh/` the Chinese ones. **A new page needs both.** 404
routing for each locale is wired in `landing/vercel.json` — update it when
adding a locale.
