---
name: publish-post
description: >-
  Add or publish an essay on amcaplan.ninja. Use when Ariel asks to draft,
  write, or publish a blog post or writing page. Covers the posts collection,
  front matter, cover image, local preview, and the master-branch GitHub Pages
  deploy. A post goes live only after Ariel explicitly approves publishing.
---

# Publish a post

A push or merge to `master` deploys the site. Do that only after Ariel explicitly says to publish. A request to draft, outline, or open a PR is not approval. Do not publish on a schedule or because a build went green. If approval is unclear, stop at the pull request.

Branch off `master`. Do not branch from or commit to `source`.

## Files and URLs

| Piece | Location |
| --- | --- |
| Post | `src/content/posts/<slug>.md` |
| Cover file | `public/images/posts/<slug>.jpg` |
| Canonical URL | `https://amcaplan.ninja/writing/<slug>/` |
| Index | `https://amcaplan.ninja/writing/` |
| Feed | `https://amcaplan.ninja/atom.xml` |

The slug is the filename without `.md`. The content loader uses that as the entry id, and the pages link to `/writing/<slug>/`. Use a flat kebab-case filename. One new post does not need changes to routing, the index, or the feed: `src/pages/writing/` lists every post, and `src/pages/atom.xml.ts` adds every post (and every talk) sorted by date.

`/site-index.json` is a JSON copy of the same entries, including `tags`.

## Front matter

Schema is the `posts` collection in `src/content.config.ts`.

```yaml
---
title: "Post Title"
date: "2026-12-01T12:00:00+02:00"
description: "One or two sentences. Shown under the title, on the index card, in the feed, and as the meta description."
tags: []
featured: false
coverImage: "/images/posts/post-title.jpg"
coverAlt: "Gouache illustration of a specific metaphorical scene, naming the objects, colors, and setting."
---
```

Then the post body in Markdown. Code fences are highlighted with Shiki (`github-light` / `github-dark-dimmed`).

- **title** (required). The HTML title becomes `Title — Ariel Caplan`.
- **date** (required). New posts use a full ISO 8601 timestamp with the Asia/Jerusalem offset in effect at local noon on that date. Noon is `+03:00` (IDT) from the Friday before the last Sunday of March up to the day before the last Sunday of October, and `+02:00` (IST) on every other date. Put the clock near noon (`T12:00:00`). The site formats the date with `toLocaleDateString` and no time zone, and GitHub Actions builds in UTC, so a timestamp just after midnight in Jerusalem renders as the previous calendar day (and can land in the previous year on `/writing/`).
- **description**. Defaults to `""`. Always set it. If it is empty, the meta description falls back to `Title — Ariel Caplan`.
- **tags**. Array of strings, default `[]`. Nothing on the site renders them; they only appear in `/site-index.json`. Leave `[]` unless Ariel names tags.
- **featured**. Defaults to `false`. Leave it false. The homepage writing grid does not read this flag. It renders four hardcoded slugs in `featuredOrder` inside `src/pages/index.astro`. Those four posts also have `featured: true`, but setting the flag on a new post does not put it on the homepage. Change that list only if Ariel asks for homepage placement.
- **coverImage**. Public path, not a filesystem path: `/images/posts/<slug>.jpg`. Optional in the schema. A new post should have one. Without it, the post page omits the image, index cards show a text placeholder, and social cards use the fallback below.
- **coverAlt**. Long specific alt text. If omitted, the alt falls back to the title, which is not the house style.
- **legacyPath**. Omit it. It is leftover metadata on migrated Octopress posts. No page reads it, and it does not create a redirect. Old URLs redirect only because they are listed in `src/config/legacy-redirects.ts`. Do not add a redirect for a new post.

## Cover image

Save a JPEG at `public/images/posts/<slug>.jpg`. Every current cover is **1200×669** and about **140–400 KB**. Match that. The post page crops with `object-cover` inside a 16:10 frame, so keep the subject away from the extreme edges.

House style, matching the existing covers: a metaphorical gouache illustration (cobalt, coral, gold, turquoise, mint show up often). No words, letters, logos, or UI chrome in the image. `coverAlt` is one specific sentence describing what is actually painted, in the same voice as the current posts (they usually start with "Gouache illustration of" or "Gouache").

If `coverImage` is missing, `src/layouts/BaseLayout.astro` sets `og:image` and `twitter:image` to `https://amcaplan.ninja/images/hero-gouache.jpg`.

## Check before asking Ariel to publish

```sh
npm run build
npm run preview
```

- The build exits clean. The dev server is not a substitute; schema errors surface at build time.
- `http://localhost:4321/writing/<slug>/` renders the title, description, date, cover, and body.
- The post is listed on `/writing/` under the intended year, and `/atom.xml` contains an item whose link is `/writing/<slug>/`.
- Links in the body resolve.
- `public/images/posts/<slug>.jpg` exists, is referenced as `/images/posts/<slug>.jpg`, and is a JPEG near 1200×669 and under about 400 KB.
- The date is the intended calendar day, with the Jerusalem offset for that date and a midday local time.
- `legacyPath` is absent, and `src/pages/index.astro` is untouched unless Ariel asked for a homepage slot.

## After Ariel says to publish

Merge the pull request into `master` (or push the commit to `master` if he asked for that directly). That push starts **Deploy to GitHub Pages**.

Confirm it is live:

1. The workflow run for that commit finishes green (build, then deploy). If another deploy is still running, this one waits; `cancel-in-progress` is false.
2. `https://amcaplan.ninja/writing/<slug>/` returns the post.
3. `https://amcaplan.ninja/writing/` lists it.
4. `https://amcaplan.ninja/atom.xml` includes it.

The `github-pages` environment URL in the deploy job is the Pages URL; the public site is the custom domain.
