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

## Publishing a post

Follow `.agents/skills/publish-post/SKILL.md`.

Publishing goes live only when Ariel explicitly says to publish. Drafting a post or opening a pull request is not that approval. Never merge to `master` on your own.
