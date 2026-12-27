# amcaplan.ninja

Personal site of Ariel Caplan: an Astro 5 static site (Tailwind 4) deployed to GitHub Pages at https://amcaplan.ninja. Source lives in this repo (`amcaplan/amcaplan.github.io`). Essays are Markdown in `src/content/posts/`; talks are a separate collection and are not part of the post workflow.

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Branches and deploy

Work from `master`. That is the default branch, and a push to it is what publishes the site.

`.github/workflows/deploy.yml` (Deploy to GitHub Pages) runs on every push to `master` and on `workflow_dispatch`. `withastro/action` builds the site; `actions/deploy-pages` deploys it. The custom domain comes from `public/CNAME`. Deploys queue; a newer push does not cancel one already running.

Do not use `source`. It is the frozen Octopress tree (last commit in 2019). The workflow also lists `main`, but that branch does not exist.

## Site structure

Collection schemas are in `src/content.config.ts`. Pages wrap `src/layouts/BaseLayout.astro`. Site metadata is `src/config/site.ts`.

Talks are Markdown in `src/content/talks/`. The index is `src/pages/talks/index.astro` (`/talks/`); a talk page is `src/pages/talks/[slug].astro` (`/talks/<slug>/`). Slide thumbnails are `public/images/talks/<slug>.jpg`, referenced as `/images/talks/<slug>.jpg`. `npm run sync:slides` (`scripts/sync-talk-slides.mjs`) refreshes those thumbnails from SpeakerDeck.

Styling is Tailwind 4 (`@tailwindcss/vite` in `astro.config.mjs`) plus `@tailwindcss/typography`. Color and surface tokens are CSS custom properties on `:root` and `:root.dark` in `src/styles/global.css` (`--bg`, `--ink`, `--muted`, `--border`, `--accent`, `--amber`, and the rest). Pages read those tokens in inline `style` attributes. Display headings use `.font-serif-display` (Iowan Old Style, New York, Charter, Georgia). Body copy is the system sans stack on `body`. Article Markdown uses `.prose.prose-warm`. The visual language is warm paper surfaces and gouache illustration: `public/images/hero-gouache.jpg` is the homepage hero and the default Open Graph image; post covers follow the same painted style.

The homepage is `src/pages/index.astro`: hero, Writing, and Speaking. The Writing grid is the hardcoded `featuredOrder` list in that file. Leave `featuredOrder` unchanged unless Ariel asks to change it. Speaking uses the talk with `featured: true` (falling back to `the-stories-we-tell-our-children`, then the newest talk) and the three slugs in `recentTalkIds`.

## Publishing a post

Follow `.agents/skills/publish-post/SKILL.md`.

Publishing goes live only when Ariel explicitly says to publish. Drafting a post or opening a pull request is not that approval. Never merge to `master` on your own.
