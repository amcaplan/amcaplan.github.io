---
name: publish-post
description: >-
  Add or publish a blog post on amcaplan.ninja (this Astro site). Use when
  asked to draft, write, add, or ship a post, essay, or writing entry,
  including front matter, the cover image, local preview, and deploy.
  Publishing goes live only after Ariel explicitly approves it.
---

# Publish a blog post

Publishing is always triggered by Ariel's explicit approval, never automatically. Draft the post and open a pull request when that helps. Merge to `master`, push to `master`, or otherwise put the post on https://amcaplan.ninja only after Ariel has clearly said to publish that post. There is no draft flag and no schedule: a future `date` does not hide a post. Once the deploy of `master` finishes, the post is public.

## Where things go

The slug is the Markdown filename without `.md`. Keep the file directly in `src/content/posts/`. The content id is that filename, and a subdirectory would put a slash in the id. Use lowercase kebab-case, unique among existing posts.

| Piece | Path | URL |
| --- | --- | --- |
| Post | `src/content/posts/<slug>.md` | `/writing/<slug>/` |
| Cover | `public/images/posts/<slug>.jpg` | `/images/posts/<slug>.jpg` |
| Writing index | `src/pages/writing/index.astro` | `/writing/` |
| Atom feed | `src/pages/atom.xml.ts` | `/atom.xml` |

`/writing/` lists every post, newest first, grouped by year. `/atom.xml` mixes posts and talks, newest first. A new post is also included in `/sitemap-index.xml` and `/site-index.json` with no extra wiring. In-page links use the trailing slash (`/writing/<slug>/`).

The homepage Writing grid is a separate list: `featuredOrder` in `src/pages/index.astro`. Leave it unchanged unless Ariel asks for the post on the homepage, and then add the slug there. The `featured` front matter field is not read for posts.

## Front matter

The `posts` schema is in `src/content.config.ts`. Copy this and fill it in. Leave `legacyPath` out.

```yaml
---
title: "Post Title"
date: "2026-12-01T15:00:00+02:00"
description: "One sentence. It is the deck under the title, the meta description, and the feed summary."
tags: []
featured: false
coverImage: "/images/posts/post-title.jpg"
coverAlt: "Gouache illustration of a specific scene, with materials and colors named and no text in the picture."
---
```

- `title` (string, required). The document `<title>` becomes `<title> — Ariel Caplan`.
- `date` (coerced to a Date, required). ISO 8601 with the Asia/Jerusalem offset in effect on that day: `+02:00` in winter (IST), `+03:00` in summer (IDT). Use the offset for the publish date. Older posts are a bad template: some are date-only (`2014-05-01`), some use US Eastern (`-04:00` / `-05:00`), and at least one winter post carries `+03:00`. The visible calendar day comes from `toLocaleDateString` with no `timeZone`, so it follows the build machine. GitHub Actions is UTC. A timestamp before 03:00 Israel time falls on the previous UTC day. On the live site, `2016-01-04T00:04:10+02:00` displays as January 3, 2016. Use 15:00 Israel time (as in the template) so the intended day survives the UTC build. The year grouping on `/writing/` uses the same timezone.
- `description` (string, default `""`). Write one. An empty description is omitted on the page, and the meta description falls back to `<title> — Ariel Caplan`.
- `tags` (string array, default `[]`). The post page and `/writing/` do not render tags. They are copied into `/site-index.json`. Leave `[]` unless Ariel asks for tags.
- `featured` (boolean, default `false`). Leave `false`. Homepage placement is `featuredOrder`, above.
- `coverImage` (optional site path). Every current post sets it. The value is the public URL (`/images/posts/<slug>.jpg`), not the `public/` filesystem path. Without it, the post page and the `/writing/` row omit the image, the homepage card falls back to a plain title block, and social previews use the fallback below.
- `coverAlt` (optional). When it is missing, the image alt is the post title. Write a real alt anyway.
- `legacyPath` (optional string). Only for an old Octopress URL, for example `/blog/2016/01/04/choose-your-constraints/`. No template reads this field. Redirects are the hand-written map in `src/config/legacy-redirects.ts`, wired through `astro.config.mjs`. A new post gets neither. To keep an old URL working, set `legacyPath` and add that path to the map.

The body is Markdown. Fenced code is highlighted with Shiki (`github-light` / `github-dark-dimmed`). Inline images use site paths, such as `![alt](/images/...)`.

## Cover image

Put a JPEG at `public/images/posts/<slug>.jpg` and set `coverImage` to `/images/posts/<slug>.jpg`.

Match the existing covers:

- Metaphorical gouache illustration: a concrete scene that stands in for the idea. Not a screenshot, diagram, logo, or photo of the author.
- No text in the image. No words, letters, or interface chrome. The title is HTML.
- Subject centered. Post and card layouts frame the image at 16/10 with `object-cover`, which crops the sides of the standard file.
- 1200×669 JPEG, the size of every current cover. Those files are about 140–390 KB. Keep a new file in that range.

`coverAlt` is one specific sentence in the same voice as the current posts: scene, materials, and colors. From `choose-your-constraints`:

> Gouache Bauhaus studio still life where translucent cobalt triangle, coral circle, and marigold square frames channel glass marbles and paper cutouts beneath a balanced hanging kinetic mobile

Open Graph and Twitter Card images are `coverImage`. `src/pages/writing/[slug].astro` passes `post.data.coverImage || '/images/hero-gouache.jpg'`, and `BaseLayout` uses `/images/hero-gouache.jpg` when no image is passed. That hero is the fallback when a post has no cover.

## Preview

Astro 5 (`astro` in `package.json`). Use Node 20 or 22. From the repo root:

```sh
npm ci
npm run dev       # http://localhost:4321/writing/<slug>/
npm run build     # must succeed; static files go to dist/
npm run preview   # serves that build
```

On the post page, confirm the title, the calendar day, the description, the cover, and every link in the body. On `/writing/`, confirm the row is under the right year.

## Branch and deploy

`master` is the default branch (`origin/HEAD` points at `origin/master`). Branch from `master` and open the pull request against `master`.

Leave the remote `source` branch alone. It is the historical Octopress branch. GitHub Pages does not build it.

This repo has no `main` branch. `.github/workflows/deploy.yml` also triggers on `main`, but new work lands on `master`.

The workflow "Deploy to GitHub Pages" runs on every push to `master` and on `workflow_dispatch`. The build job runs `withastro/action@v6`. The deploy job runs `actions/deploy-pages@v5` into the `github-pages` environment. `public/CNAME` is `amcaplan.ninja`. Deploys queue rather than cancel (`cancel-in-progress: false`).

After Ariel approves and the merge to `master` is pushed:

1. Wait until that commit's Actions run is green (build, then deploy).
2. Give the site a minute, then confirm:
   - `https://amcaplan.ninja/writing/<slug>/` shows the title, date, description, cover, and body
   - `https://amcaplan.ninja/writing/` lists the post under the right year
   - `https://amcaplan.ninja/atom.xml` contains the item

## Checklist

- Ariel has explicitly approved this post before it merges to `master`.
- `src/content/posts/<slug>.md` is kebab-case and unique. The URL will be `/writing/<slug>/`.
- Front matter matches the schema. The date is ISO 8601 with the current Asia/Jerusalem offset and an afternoon time, so the UTC build shows the intended day.
- Description is a real sentence. `tags` is `[]`. `featured` is `false`. `legacyPath` is absent unless this preserves an old Octopress URL, in which case `src/config/legacy-redirects.ts` has the same path.
- `public/images/posts/<slug>.jpg` is a 1200×669 JPEG, gouache, no text, subject centered, file size in line with the other covers. `coverImage` and `coverAlt` match it.
- `npm run build` succeeds. Preview shows the post, the index row, the image, and working body links.
- After the approved merge, the Pages workflow is green and the three live URLs above are right.
