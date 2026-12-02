# raymondcollazo.com

The source of [raymondcollazo.com](https://raymondcollazo.com/), a blog of long-form technical posts.
It is a [Hugo](https://gohugo.io/) site, and its theme lives in this repo under `themes/reader/`.

## Run it locally

The Hugo version is pinned in `mise.toml`. With [mise](https://mise.jdx.dev/) installed:

```sh
mise install
mise run serve
```

Without mise, install the same Hugo version and run `hugo server -D`. The site is then at
http://localhost:1313, drafts included.

## How it deploys

Cloudflare Workers Builds builds the site from `main`. It runs `build.sh`, which installs the pinned
Hugo and runs `hugo --gc --minify`, and then serves the `public/` folder as set in `wrangler.toml`.

## Layout

Posts are page bundles in `content/posts/<slug>/`. Site-level template overrides are in `layouts/`.
`AGENTS.md` holds the rules for working in the repo, and `DESIGN.md` describes the theme's design.

## Licensing

The post text and the site design are all rights reserved, so this repo has no license file. The
fonts in `themes/reader/static/fonts` are under their own licenses, which are included next to them.
Third-party photos are credited in the posts that use them.
