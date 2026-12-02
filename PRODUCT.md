# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineers and students working at the meeting point of infrastructure, software and security: people learning DevOps, SRE practice, containers and cybersecurity operations, usually arriving from a search result or a shared link to one specific guide. They read on a laptop while working through an example, or on a phone to get the overview first, and they come back to a guide by its section anchors.

## Product Purpose

raymondcollazo.com is the personal learning blog of Ramon (Raymond) Collazo, an aspiring DevOps engineer and computer science master's student with a background in electronics and electrical engineering. He documents what he studies, builds, breaks and improves, turning complex topics into clear explanations and practical examples. Success is a reader finishing a long guide with the topic understood, and being able to return to the exact section they need.

## Positioning

A learner's notebook written in public, not an expert's pronouncement. The About page states it directly: the blog is not meant to present the author as an expert, it is meant to be honest. Posts are structured long-form guides (numbered chapters, tables, worked commands) written by someone who came to software from circuits, signals and power systems and thinks in terms of systems and reliability.

## Operating Context

- Hugo static site, pinned to 0.153.2, built by `build.sh` with `hugo --gc --minify` on Cloudflare.
- Posts are page bundles under `content/posts/<slug>/` with front matter `cover.image`, `cover.relative`, optional `cover.alt` and `cover.caption`, `summary`, `draft`.
- Posts link to their own sections with Hugo's default heading IDs (for example `#1-introduction`), so those IDs are part of the content contract.
- `layouts/_default/_markup/render-link.html` opens external links in a new tab with `rel="noopener noreferrer"`. That behavior stays.
- Main menu: Posts, About. RSS and a 404 page exist.

## Capabilities and Constraints

- Content types in use: long prose, numbered chapter lists, many fenced code blocks (shell, Dockerfile, YAML), tables, inline images with captions, cover images, internal anchor links, external links.
- Post length runs from about 1,300 to more than 5,000 words, so in-page wayfinding matters.
- No runtime dependency on third-party CDNs. Self-hosted fonts or Google Fonts are acceptable.
- The theme lives in this repository, not in a new submodule.
- Light and dark mode are both required, and phone width must not scroll horizontally.

## Brand Commitments

- Site title: Raymond Collazo. The author signs as Ramon Collazo and accepts both names.
- Voice: first person, plain, modest, methodical. No hype and no claims of authority.
- No em dashes or en dashes in anything user-facing.

## Evidence on Hand

- Five posts under `content/posts/`: a Docker guide in fourteen chapters, SRE operating models, a cybersecurity playbook, a resilience guide for organizations, and a draft research post on the Vera C. Rubin Observatory with tables and captioned photographs.
- `content/about.md`.
- Cover images in each bundle; two credited photographs (camera and mirror) in the Rubin bundle.
- No logo, no author portrait, no testimonials, no analytics. Future work must not invent them.

## Product Principles

1. The post is the product. Chrome exists to help someone read and navigate a long guide, and otherwise stays out of the way.
2. Honest over impressive. The site should look like careful notes from a working learner, not a personal brand campaign.
3. Technical content is first class. Code, tables and figures get the same care as prose, because they are where the reader spends their attention.
4. Links are promises. Anchors, URLs and feeds keep working across any redesign.
5. Low maintenance. One person runs this in spare time, so the theme must be small, dependency free and easy to reason about.

## Accessibility & Inclusion

No formal standard was specified. Working target (assumed): WCAG 2.2 AA contrast in both color modes, full keyboard access, visible focus, and respect for reduced motion preferences.
