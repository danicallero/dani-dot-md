# dani.md

Personal site of Daniel Callero Costales: portfolio, projects and blog.
Astro, plain CSS, no client framework.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build
pnpm preview
```

## Add something

```bash
pnpm new post "The title"
pnpm new project "The title"
pnpm new photo ~/Desktop/photo.jpg "The caption" "What you see in it"   # album of the about page
```

Each post and project is one `.mdx` file. The command makes it as a draft, which you only see under `pnpm dev`,
and a folder for its pictures. Delete `draft: true` to publish it. The lists, the home page, the RSS feed, the
share image, the reading time, `llms.txt` and the markdown version all come from that file.

```mdx
---
title: "The title"
description: "One line about it"
date: 2026-12-24        # posts
year: 2026              # projects. Also: order, featured, github, url
tags: ["HackUDC"]
gallery:                # optional, the strip at the top. The first picture is the cover
  - cover.webp
  - src: demo.mp4
    poster: demo-poster.webp
    caption: The demo
---

Normal text, with a [link](/about) and a note in the margin.^[The note, with [links](/blog) too.]

![What you see in the picture](photo.webp)
*The caption*

![Two pictures](one.webp)
*Together they make a row*
![side by side](two.webp)
*Each with its caption*
```

A post is signed by me. If you write one with someone, list everyone in its frontmatter, in order:

```yaml
authors:
  - me
  - name: Their name
    url: https://their.site
    image: /authors/them.jpg # optional, a square picture in public/
```

A name without a path is a file in the media folder of the entry. `photo.webp#center` makes a picture narrower and
centered, and `#plain` takes its frame away. If a picture is missing or a field is misspelled, the build says which.
The first time a page mentions someone, link to their personal website, or to their GitHub if they don't have one.
The cards that open over links to other sites are made during the build, by asking each site for its title and picture.
The playlists come from Apple Music in the same way: to add one, put its address in `src/data/site.ts`. The site is
built again every morning, so changes there arrive without a push.

## Where things live

| What | Where |
| --- | --- |
| Posts | `src/content/blog/*.mdx`, media in `public/blog/<slug>/media/` |
| Projects | `src/content/projects/*.mdx`, media in `public/projects/<slug>/media/` |
| Name, nav, links, email, bio, album, playlists | `src/data/site.ts` |
| Design tokens and all styles | `src/styles/global.css` |

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy-pages.yml`); the domain is set by `public/CNAME`.
