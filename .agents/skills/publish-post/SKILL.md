---
name: publish-post
description: >-
  Add or publish an essay on amcaplan.ninja. Use when Ariel asks to draft,
  write, or publish a blog post or writing page. Covers the posts collection,
  front matter, cover image, local preview, and the master-branch GitHub Pages
  deploy. A post goes live only after Ariel explicitly approves publishing.
  Ask him before placing a post on the homepage.
---

# Publish a blog post

Publishing is a push or merge to `master`, and it happens only after Ariel explicitly says to publish that post. A request to draft, outline, or open a pull request is not approval. There is no draft flag and no schedule: `getCollection('posts')` returns every post, so a future `date` does not hide one. If approval is unclear, stop at the pull request.

Branch off `master`. Do not branch from or commit to `source`.

## Where things go

The slug is the Markdown filename without `.md`. Keep the file directly in `src/content/posts/`. The content id is that filename, and a subdirectory would put a slash in the id. Use lowercase kebab-case, unique among existing posts.

| Piece | Path | URL |
| --- | --- | --- |
| Post | `src/content/posts/<slug>.md` | `/writing/<slug>/` |
| Cover | `public/images/posts/<slug>.jpg` | `/images/posts/<slug>.jpg` |
| Inline images | `public/images/posts/<slug>/<file>` | `/images/posts/<slug>/<file>` |
| Writing index | `src/pages/writing/index.astro` | `/writing/` |
| Atom feed | `src/pages/atom.xml.ts` | `/atom.xml` |

`/writing/` lists every post, newest first, grouped by year. `/atom.xml` mixes posts and talks, newest first. A new post is also included in `/sitemap-index.xml` and in `/site-index.json` (which copies `tags`) with no extra wiring. Generated links use the trailing slash (`/writing/<slug>/`).

Talks are a separate collection. This skill does not cover them.

## Front matter

The `posts` schema is in `src/content.config.ts`. Copy this and fill it in. Leave `legacyPath` out.

```yaml
---
title: "Post Title"
date: "2026-12-14T12:00:00+02:00"
description: "Short one-line hook in third person. Shown under the title, on the index and homepage cards, in the feed, and as the meta description."
tags: []
featured: false
coverImage: "/images/posts/post-title.jpg"
coverAlt: "Gouache illustration of a specific metaphorical scene, naming the objects, colors, and setting."
---
```

The body is Markdown. Do not start it with a `# ` heading. `src/pages/writing/[slug].astro` renders `title` as the page H1, so a body heading would be a second one. Section headings are `##` and below. Post titles and section headings use title case. No current post opens with `# `; `speeding-up-a-simple-static-site-with-cloudinarys-help` opens with `##`.

GitHub-flavored Markdown is on by default (`markdown.gfm` in Astro, and `astro.config.mjs` does not set it to false). Footnotes render: a `[^id]` reference becomes a link, and the `[^id]:` definition is listed at the end of the article. `power-user-ai-under-2-a-day` and `what-should-a-junior-developer-work-on-first` use them. Fenced code is highlighted with Shiki (`github-light` / `github-dark-dimmed`). Inline images use site paths; see Inline images below.

- **title** (string, required). Use title case. The document `<title>` becomes `<title> — Ariel Caplan`.
- **date** (coerced to a Date, required). New posts use a full ISO 8601 timestamp with the Asia/Jerusalem offset in effect at local noon on that date. Noon is `+03:00` (IDT) from the Friday before the last Sunday of March through the day before the last Sunday of October, and `+02:00` (IST) on every other date. Put the clock at noon or later (`T12:00:00` in the template). The site formats the date with `toLocaleDateString` and no `timeZone`, and the year grouping on `/writing/` uses `getFullYear()` the same way. GitHub Actions builds in UTC, so a timestamp just after midnight in Jerusalem falls on the previous UTC calendar day (and can land in the previous year). On a UTC build, `2016-01-04T00:04:10+02:00` displays as January 3, 2016. Older posts are a bad template: some are date-only (`2014-05-01`), some use US Eastern (`-04:00` / `-05:00`), and at least one December post carries `+03:00` (`git-commit-message-anti-patterns`).
- **description** (string, default `""`). Write a short one-line hook in third person, matching the voice of `arrivederci-river-hello-hallel`, `power-user-ai-under-2-a-day`, and `babys-first-keynote`. Do not write a multi-sentence summary, and do not use first person. An empty description is omitted on the page, and the meta description falls back to `<title> — Ariel Caplan`.
- **tags** (string array, default `[]`). The post page and `/writing/` do not render tags. They are copied into `/site-index.json`. Leave `[]` unless Ariel names tags.
- **featured** (boolean, default `false`). Leave `false`. Post templates do not read this flag. Homepage placement is `featuredOrder` in `src/pages/index.astro`, below.
- **coverImage** (optional site path). Every current post sets it. The value is the public URL (`/images/posts/<slug>.jpg`), not the `public/` filesystem path. Without it, the post page omits the image, the `/writing/` row omits the thumbnail, the homepage card falls back to a plain title block, and social previews use the fallback below.
- **coverAlt** (optional). When it is missing, the image alt is the post title. Write a real alt anyway.
- **legacyPath** (optional string). Omit it. It is leftover metadata on migrated Octopress posts. No page reads it, and it does not create a redirect. Old URLs redirect only because they are listed in `src/config/legacy-redirects.ts`, wired through `astro.config.mjs`. A new post gets neither. To keep an old URL working, set `legacyPath` and add that path to the map.

## Cover image

Put a JPEG at `public/images/posts/<slug>.jpg` and set `coverImage` to `/images/posts/<slug>.jpg`.

Every current cover is a **1200×669** JPEG. File sizes run from about 84 KB (`power-user-ai-under-2-a-day.jpg`) to about 390 KB. Match the dimensions. A file in that size span is in line with the set.

The post page, the `/writing/` row, and the homepage card frame the image at 16/10 with `object-cover`, which crops the left and right sides of a 1200×669 file. Keep the subject centered, away from the extreme edges.

Default for a new cover: a metaphorical gouache illustration (cobalt, coral, gold, turquoise, and mint show up often). No words, letters, logos, or UI chrome. The title is HTML. `power-user-ai-under-2-a-day.jpg` is the exception already published: a gouache portrait with tool logos and the labels "OpenQuick" and "Lenny's". Follow the no-text style unless Ariel asks for a cover like that one.

`coverAlt` is one specific sentence in the same voice as the current posts: scene, materials, and colors. They usually start with "Gouache illustration of" or "Gouache". From `choose-your-constraints`:

> Gouache Bauhaus studio still life where translucent cobalt triangle, coral circle, and marigold square frames channel glass marbles and paper cutouts beneath a balanced hanging kinetic mobile

Open Graph and Twitter Card images are `coverImage`. `src/pages/writing/[slug].astro` passes `post.data.coverImage || '/images/hero-gouache.jpg'`, and `BaseLayout` uses `/images/hero-gouache.jpg` when no image is passed. That hero is the fallback when a post has no cover.

## Inline images

Keep the cover at `public/images/posts/<slug>.jpg`. Put screenshots and other body images in a folder named for the slug: `public/images/posts/<slug>/<file>`. Reference them in Markdown as `/images/posts/<slug>/<file>`.

`arrivederci-river-hello-hallel` is the current example. Its screenshots live in `public/images/posts/arrivederci-river-hello-hallel/` and the body links them as `/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-17-at-20-31-00.png` (and the other files in that folder). Write a specific `alt`. That post also puts an italic caption on the line after some images.

Older posts sometimes point at files directly under `public/images/` (`/images/activation_energy.svg` in `make-it-easy-to-do-the-right-thing`). New inline images use the slug folder.

Body images on the post page are in `[data-lightbox-scope]`, so `src/components/ImageLightbox.astro` makes them expandable.

## Homepage

The Writing grid on `/` is the hardcoded `featuredOrder` list in `src/pages/index.astro`. Read that array there for the current slugs. Ariel's preference is to gradually replace non-AI entries with his best AI posts. When a new post might belong on the homepage, ask him whether it should, and which current slug to swap out. Leave `featuredOrder` unchanged until he names the one to replace. Setting `featured: true` does not add the post, and the list is not appended to.

## Preview

Astro 5 (`astro` 5.18 in the lockfile). Node must be `18.20.8`, `^20.3.0`, or `>=22.0.0`. From the repo root:

```sh
npm install
npm run dev       # http://localhost:4321/writing/<slug>/
npm run build     # must succeed; static files go to dist/
npm run preview   # serves that build
```

The dev server is not a substitute for the build; schema errors surface at build time.

On the post page, confirm the single H1 is the front-matter title, the calendar day, the description, the cover, footnotes if the body has any, and every link. On `/writing/`, confirm the row is under the right year. On `/`, confirm the Writing grid changed only if Ariel named a slug to swap.

## Branch and deploy

`master` is the default branch (`origin/HEAD` points at `origin/master`). Branch from `master` and open the pull request against `master`.

Leave the remote `source` branch alone. It is the frozen Octopress tree (last commit in 2019). GitHub Pages does not build it.

This repo has no `main` branch. `.github/workflows/deploy.yml` also triggers on `main`, but new work lands on `master`.

The workflow "Deploy to GitHub Pages" runs on every push to `master` and on `workflow_dispatch`. The build job runs `withastro/action@v6`. The deploy job runs `actions/deploy-pages@v5` into the `github-pages` environment. `public/CNAME` is `amcaplan.ninja`. Deploys queue rather than cancel (`cancel-in-progress: false`).

After Ariel approves and the merge to `master` is pushed:

1. Wait until that commit's Actions run is green (build, then deploy). If another deploy is still running, this one waits.
2. Give the site a minute, then confirm:
   - `https://amcaplan.ninja/writing/<slug>/` shows the title, date, description, cover, and body
   - `https://amcaplan.ninja/writing/` lists the post under the right year
   - `https://amcaplan.ninja/atom.xml` contains the item
   - If he named a homepage swap, `https://amcaplan.ninja/` shows the new slug in the Writing grid and no longer shows the one he replaced

The `github-pages` environment URL in the deploy job is the Pages URL. The public site is the custom domain.

## Checklist

- Ariel has explicitly approved this post before it merges to `master`.
- Asked Ariel whether this post should be on the homepage, and which current `featuredOrder` slug to swap out. `src/pages/index.astro` is unchanged until he names one. `featured` stays `false`.
- `src/content/posts/<slug>.md` is kebab-case, flat, and unique. The URL will be `/writing/<slug>/`.
- Front matter matches the schema. Title uses title case. The date is ISO 8601 with the Asia/Jerusalem offset for local noon on that day, and the clock is noon or later, so the UTC build shows the intended day.
- The body does not open with a `# ` heading. Section headings use title case. Footnote references have matching definitions.
- Description is a short one-line hook in third person, not a multi-sentence summary. `tags` is `[]` unless Ariel named tags. `legacyPath` is absent unless this preserves an old Octopress URL, in which case `src/config/legacy-redirects.ts` has the same path.
- `public/images/posts/<slug>.jpg` is a 1200×669 JPEG, subject centered, file size in line with the other covers (about 84–390 KB). `coverImage` and `coverAlt` match it. A new cover is metaphorical gouache with no text unless Ariel asked otherwise.
- Inline images, if any, live at `public/images/posts/<slug>/<file>` and are linked as `/images/posts/<slug>/<file>`.
- `npm run build` succeeds. Preview shows the post, the index row, the image, and working body links.
- After the approved merge, the Pages workflow is green and the live URLs above are right.
