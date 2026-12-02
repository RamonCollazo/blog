# AGENTS.md

Rules for anyone working in this repo, human or AI agent. Personal tools and preferences belong
in your own user-level agent config, not here.

## What this repo is

The source of raymondcollazo.com: a Hugo site of long-form technical posts. Production is built by
Cloudflare from `master` using `build.sh`.

## Layout

| Path | Holds |
|---|---|
| `content/posts/<slug>/` | One page bundle per post: `index.md` plus its images (cover image set with `cover.image` and `cover.relative`) |
| `content/about.md` | The About page |
| `layouts/` | Site overrides on top of the theme |
| `themes/reader/` | The theme, kept in this repo (no submodule). `params.palette` in `hugo.yaml` picks the palette: `slate` (default), `warm`, `cool`, `ivory` or `oatmeal` |
| `build.sh` | The Cloudflare build: installs pinned tools, then `hugo --gc --minify` |

## Rules

- **Pushing publishes.** A push to `master` reaches the public mirror and triggers the production
  build. Push only when the site owner says so. Experiments live on their own branches (for example
  `theme/*`) and are not pushed unless asked.
- **The repo is public.** No personal data, student IDs, grades or private notes in posts, commits or
  config.
- **Hugo is pinned.** The version in `mise.toml` must match `build.sh`. Bump both together.
- **Drafts first.** New posts start with `draft: true`. Set `date` to the real publish day when
  flipping a post to `draft: false`.
- **Verify the build.** `hugo --gc --minify` must pass with no new warnings before committing.
  Preview with `hugo server -D`.

## Writing posts

- Plain sentences in the author's voice. No punchy fragments, slogans or pull-quote lines.
- No em dashes or en dashes (an en dash only in numeric ranges).
- Never invent the author's opinions or feelings ("I was surprised", "my favorite"). Ask.
- Every figure must trace to a cited source; link sources inline where first mentioned and list them
  at the end.
- Credit images and keep their licenses.
