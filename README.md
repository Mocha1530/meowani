# MeowAni

An anime discovery app built on the [AniList API](https://docs.anilist.co/):
a library of trending and seasonal titles, a filterable catalog, detail pages,
and links to the official services that stream each title. It hosts no video.

## Run it

```bash
npm ci
cp .env.example .env.local   # optional
npm run dev
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Development server                            |
| `npm run build`     | Production build                              |
| `npm run check`     | Lint and type-check                           |
| `npm run gen-types` | Regenerate GraphQL types from AniList         |

## Layout

```
src/
  app/                 Routes only: fetch, compose, export metadata
  components/
    anime/             Cards, carousels, spotlight, detail page pieces
    catalog/           Browse filters and results
    shared/            Page shell, sections, empty/error states, footer
    navigation/        Sidebar and breadcrumb
    ui/                shadcn primitives
  config/              Site name, URL, image hosts
  lib/
    anilist/           GraphQL client
    anime/             Cached detail lookup
    catalog/           Filter model, options, AniList variables, query
    routes.ts          Every in-app URL
    metadata.ts        Canonical + Open Graph + Twitter tags
  utils/mapper.ts      AniList media -> the shapes the UI renders
```

## Conventions

- **Links** come from `routes`, never string literals.
- **AniList data** goes through `utils/mapper.ts`. Keep enums raw in data and
  call `formatEnum` only when displaying them.
- **Pages** wrap their content in `<PageScroll>`; titled rows use `<Section>`.
- **Caching**: `"use cache"` functions throw on failure. Catch outside them so
  an error is never cached. Error classes don't survive that boundary, so
  inspect them inside.

## Common changes

**Add a catalog filter**

1. Add its URL parser in `lib/catalog/filters.ts`.
2. Add its options in `lib/catalog/options.ts` (selects only).
3. Add its control in `components/catalog/filter-config.ts`.
4. Map it to an AniList variable in `lib/catalog/variables.ts`.

**Add a library row**: add an entry to `librarySections` in
`app/(with-sidebar)/library/sections.tsx`.
