---
version: 1
slug: "themes-reader-layouts-single-html"
primary_target: "themes/reader/layouts/single.html"
related_targets: ["themes/reader/layouts/home.html","themes/reader/assets/css/main.css"]
---

# Surface brief: the reader theme (whole site)

Scope: every page of raymondcollazo.com (home, post list, single post, About, 404). Visitor mode: Read.

Audience and job: an engineer or student arriving at one long technical guide, reading it through or returning to one section. Content: long prose, numbered chapters, code, tables, captioned figures. Constraints: Hugo 0.153.2, default heading IDs, no third-party runtime requests, light and dark, phone width without horizontal scroll.

## Direction contract

THESIS: A page you settle into. Nothing stands between the reader and the first paragraph, color sets a mood instead of drawing boxes, and navigation waits until it is wanted. It refuses frames, labeled cells and anything that has to be decoded before reading.

OWN-WORLD: A tinted paper ground with ink, headings and accent drawn from one hue family, in interchangeable palettes chosen with params.palette (slate by default: ivory ground, slate blue header and headings, terracotta accent; also warm, cool, ivory and oatmeal), each with a light and a dark mode. Literata for reading and headings, Figtree for small interface text, Commit Mono for code. Soft 12px corners, tinted panels for code and tables, a tinted header field, no bright bands.

STORY: The reader sees a title, one line of meta, the cover and the opening paragraph, starts reading, and finds each new section marked by a small accent rule. At the end, the next and previous posts are waiting.

FIRST VIEWPORT: A quiet masthead (site name left; Posts, About and a light or dark toggle right). Centered below: the post title in Literata, one meta line (date, reading time), the cover image with rounded corners, then the opening paragraph set slightly larger. On wide screens a light contents list sits in the left margin beside the text; on narrower screens a small Contents button appears at the bottom corner when scrolling back up.

FORM: seed: none (pinned). "a warm, inviting page that feels good to settle into", "Color, used warmly and calmly: color should carry mood (ground, headings, links, code panels, image treatment, section openers), never alarm. No full-width bright bands.", "palette 1 warm (for example paper and terracotta or similar), palette 2 cool and soft (for example sage or dusk blue or similar)", "the first screen of a post is title, a short line of meta, the cover and the opening paragraph. Nothing to decode. Contents available but unobtrusive."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

None. The site owner chose the slate palette and the home tagline.
