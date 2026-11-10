# Personal website

Built with [Astro](https://astro.build). Content is plain Markdown.

## Where things live

| To change | Edit |
| :-- | :-- |
| Name, tagline, email, footer links, navigation | `src/site.ts` |
| Site address (used by the RSS feed) | `astro.config.mjs` |
| Essays | one `.md` file each in `src/content/essays/` |
| Library (books, movies, articles) | one `.md` file each in `src/content/library/` |
| Projects | `src/content/projects.yaml` |
| Now and About pages | `src/pages/now.md`, `src/pages/about.md` |
| Colours, fonts, spacing | `src/styles/global.css` |

## Adding an essay

Create `src/content/essays/my-title.md`. The file name becomes the URL.

```md
---
title: My title
description: One line shown in lists and the RSS feed.
date: 2026-11-10
tags: [learning]
draft: true
---

Text goes here.
```

`draft: true` shows the essay in `npm run dev` but leaves it out of the built site. Remove the line to publish.

## Adding a library item

Create `src/content/library/some-title.md`.

```md
---
title: Some Title
creator: Author or director
type: book        # book, movie or article
year: 2020
finished: 2026-11-10
favourite: true   # optional, shows a star
url: https://...  # optional, for articles
take: A short comment shown in the list.
essay: my-title   # optional, file name of a related essay
---

Optional longer notes. If you write anything here, the item gets its own page.
```

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local server at `localhost:4321` |
| `npm run build` | Build the site to `./dist/` |
| `npm run preview` | Preview the built site locally |
