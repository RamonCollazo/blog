# Design: the reader theme

How raymondcollazo.com looks and why. The theme lives in `themes/reader/`; its color tokens are the custom properties at the top of `themes/reader/assets/css/main.css`.

## Overview

A page you settle into. The first screen of a post is its title, one line of meta, the cover and the opening words, and nothing needs decoding. Navigation exists and waits until it is wanted.

Color and depth live around the reading, never behind it. A tinted header field holds the site name and the title, and the cover image rests across its lower edge with a soft shadow. Cards, code panels and tables sit slightly above a calm tinted ground, and the page ends on a deep colored footer. The palette is called slate: an ivory ground, slate blue for headings and the header field, terracotta as the main accent and sage as the supporting hue. It has a light and a dark mode.

**Key Characteristics:**
- Reading first: Literata at 19px with 1.7 line height in a 41rem column, on a calm ground with nothing tinted behind paragraphs
- A tinted header field with the cover overlapping its lower edge
- One main accent and one supporting hue
- Soft shadows and light cards for depth; body text above 9:1, every other text pair at 5:1 or better
- Filled chapter number badges and a two-part opener rule on sections
- Contents as a margin list with a filled current item on wide screens, and a button otherwise
- A deep colored footer closing the page

## Colors

Each role below is a token in the stylesheet, shown as `--name`.

### Primary
- **Accent** (`--accent`, terracotta; cognac in dark mode): links, numbered list markers, the chapter badge fill, the opener rule, meta dots, the Contents button in light mode, the focus ring.
- **Accent Strong** (`--accent-strong`): link hover, the current item in Contents.
- **Heading Ink** (`--head`, slate blue): titles and headings.

### Secondary
- **Support** (`--accent-2`, sage): bullet markers, the code language label, the second dot in the site mark and in the opener rule.
- **Support Wash** (`--wash-2`): blockquotes.

### Neutral and surfaces
- **Ground** (`--bg`): the page. Tinted, never white.
- **Field** (`--field` to `--field-2`): the header field, a soft vertical gradient within one hue family.
- **Card** (`--card`): post cards, tables, the open contents list, the current menu item. Lighter than the ground in light mode, slightly raised in dark mode.
- **Surface** and **Surface Strong** (`--surface`, `--surface-2`): inline code and hovered contents items; the draft badge, and the Contents button in dark mode.
- **Wash** (`--wash`): table heads, the current Contents item, hovered link fill, the "Keep reading" cards, text selection.
- **Code Ground** and **Code Head** (`--code-bg`, `--code-head`): the code panel and its header strip.
- **Deep** (`--deep`) with **On Deep** (`--on-deep`): the footer band.
- **Ink** and **Soft Ink** (`--ink`, `--ink-soft`): body text; meta, captions, summaries, the contents list.
- **Rule** (`--rule`): hairlines and panel outlines.

### Values

| Role | Light | Dark |
|---|---|---|
| Ground | ivory `#f6f2e3` | charcoal `#181b1e` |
| Card | alabaster `#fcfaf5` | `#212429` |
| Body text | slate graphite `#35404b` | bone `#e1dacb` |
| Soft text | `#4f5964` | `#b7b0a2` |
| Headings | slate blue `#243f59` | pale slate `#cee1f1` |
| Header field | slate blue `#344d64` to `#2b435a` | `#203244` to `#1b2a39` |
| Text on header | `#f8f3e4`, body `#eae4d6`, soft `#d0cabb` | `#cee1f1`, body `#e1dacb`, soft `#b7b0a2` |
| Accent | terracotta `#9d3e1f`, strong `#7b2811` | cognac `#e2a577`, strong `#f2c8a1` |
| Accent on header | `#f9c3ab`, strong `#fdddc9` | `#e2a577`, strong `#f2c8a1` |
| Supporting hue | sage `#49603d` | `#adc7a0` |
| Wash | clay `#ecd4c0` | `#2c4257` |
| Surface, strong surface | `#ebe5d5`, `#e7dfcd` | `#23272b`, `#2e333a` |
| Code ground, head | `#eeeadb`, `#e2dbc8` | `#202328`, `#292e35` |
| Footer band | deep slate `#1f374e` | `#203244` |

Text inside the header field reads its colors from the `--on-field-*` tokens (`--on-field`, `--on-field-ink`, `--on-field-soft`, `--on-field-accent`, `--on-field-strong`, `--on-field-accent-2`, `--field-chip`, `--field-wash`). In light mode the header field is dark, so these carry light values there; in dark mode they point back at the ordinary text tokens.

### Contrast
Computed from the tokens (WCAG contrast ratio). Body text on the ground is 9.5:1 in light mode and 12.4:1 in dark mode. The lowest text pair is 5.1:1 in light mode (the code language label) and 5.7:1 in dark mode (code comments).

### Named Rules
**The Color Around, Calm Within Rule.** Color fills the header field, panels, badges, cards and the footer. Paragraphs always sit on the plain ground, and inline code stays neutral.

**The Two Hue Rule.** The palette has a main hue (links, headings, badges, washes) and one supporting hue (bullets, the code language label, the second dot of the mark and the opener rule). The supporting hue never fills an area inside running text.

**The Mood Not Alarm Rule.** No hue on the page may read as error, warning or success. Reds and pinks are out for the supporting hue.

**The Both Modes Rule.** Any new color role must be defined for light and dark mode, or not added.

## Typography

**Display Font:** Literata (with Georgia fallback)
**Body Font:** Literata
**Label/Mono Font:** Figtree for small interface text; Commit Mono for code

**Character:** Literata was made for long reading on screens, and it carries both text and headings so the page speaks in one voice. Figtree handles the things that are not reading (menu, meta, contents, table cells, buttons, badges). Commit Mono is only for code.

### Hierarchy
- **Display** (600, clamp 1.9rem to 2.75rem, 1.14): page and post titles. The home statement goes up to 3rem.
- **Headline** (620, clamp 1.55rem to 1.9rem, 1.2): h2 section headings.
- **Title** (620, 1.32rem, 1.3): h3. h4 is Figtree 700 at 1.08rem so it reads as a different level.
- **Body** (400, 1.1875rem, 1.7): prose, 63 to 66 characters per line. The opening paragraph of a post is 10% larger. Steps down to 1.125rem below 30rem and 1.0625rem below 22.5rem.
- **Label** (Figtree 500 to 700, 0.8rem to 1rem): menu, meta, contents, table cells, buttons, badges.
- **Mono** (400, 0.855rem, 1.68): code blocks; inline code at 0.84em.

### Named Rules
**The Serif Reads, Sans Assists Rule.** Anything the reader reads as content is Literata. Figtree is for chrome and tabular data. Monospace is for code only.

## Layout

A centered reading column of 41rem with a fluid gutter (`clamp(1.125rem, 0.6rem + 2.4vw, 2rem)`). Home and lists use a 50rem column. The masthead and footer contents align to 68rem; the header field and the footer band run the full width.

A post runs: header field (masthead, title, meta line), cover (column width, at most 23.5rem tall and shorter on short screens, pulled 4.25rem up into the field), opening paragraph, body, "Keep reading", footer band. From 80rem up, a 14.5rem contents list sits in the left margin beside the text, sticky. Below 80rem the meta line carries a Contents link, and a Contents button rests at the bottom right: it hides while the reader scrolls down and returns on scroll up.

Home and lists show posts as cards: title, summary, meta line and a cover thumbnail (to the right from 44rem, beside the summary on small tablets, on top of the card below 30rem).

## Elevation & Depth

Three soft levels, all using `--shadow`, a dark tone of the palette (20% alpha in light mode, 55% in dark):
- **Resting card:** `0 10px 26px -18px`. On hover the card lifts 3px with `0 22px 38px -20px`.
- **Cover and images:** a 1px ring in the rule color plus `0 24px 44px -24px` (cover) or `0 18px 34px -22px` (inline images).
- **Floating Contents:** the button `0 8px 20px -8px` plus `0 2px 6px -2px`; its open list `0 18px 40px -14px` plus `0 3px 10px -3px`.

### Named Rules
**The Soft Lift Rule.** Depth is a light card plus a wide, soft, downward shadow in a dark tone of the palette. No hard offsets, no glows, and no shadow on anything inside the text column except images.

## Shapes

Soft and consistent: 12px on code panels, tables, inline images and blockquotes; 14px on the cover; 16px on "Keep reading" cards and the contents list; 18px on post cards; 8px on menu and contents items; 5px on inline code; full pills for chapter badges, the Contents button, the draft badge and the skip link. Outlines are 1px in the rule color.

## Components

### Header Field (signature)
A full-width tinted field holding the masthead and the page title. The site name is preceded by a small mark of two overlapping dots, accent and support. Menu links are soft ink; the current one sits on a light card pill. On posts the cover overlaps the field's lower edge.

### Section Opener
Numbered chapter headings ("5. Using Third-Party Images") show the number in a filled accent circle, 2.3rem, in Figtree 700. Headings without a number get a short two-part rule above them: an accent dash and a support dot.

### Contents
- **Margin list (80rem and up):** "Contents" in small bold Figtree, then top-level sections in soft ink. The current section is bold accent-strong text on a wash pill.
- **Button and list (below 80rem):** a pill with a three-line icon and the word Contents, filled with the accent in light mode and a quiet raised surface in dark mode. It opens a rounded card list above itself; the current section is tinted. Closes on selection, Escape, an outside tap or scrolling away. Without JavaScript it sits in the flow under the cover.

### Post Card
A light card with a soft shadow. The whole card is the link; hover lifts it and turns the title accent; keyboard focus rings the whole card.

### Code Panel
A tinted panel with a 1px outline. A slightly deeper header strip carries the language in the support hue at the left and Copy at the right. Code is Commit Mono with four soft token colors and soft comments. Long lines scroll inside the panel, and the panel is a keyboard stop only when it scrolls.

### Table
A card with a 1px outline: head row on the wash in heading ink, hairlines between rows, first column semibold, Figtree throughout. Wide tables scroll inside the card.

### Figure
Rounded image with a ring and soft shadow, then a centered italic caption in soft ink at 0.92rem.

### Keep Reading
A hairline and "Keep reading", then two wash-tinted cards for the next and previous posts (label, title, reading time) and an "All posts" link. Hover lifts the card.

### Footer Band
Full width. In light mode a deep shade of the main hue with light text; in dark mode the same tint as the header field.

### Links and Badge
- **Text links:** accent text with an accent underline; on hover the text deepens and the link takes a wash fill.
- **Inline code:** neutral surface with a hairline ring.
- **Draft badge:** a neutral pill in ink.

## Do's and Don'ts

### Do:
- **Do** keep the first screen of a post to title, meta, cover and the opening paragraph.
- **Do** define every color for both modes, and re-check contrast after any token change.
- **Do** keep body text at Literata 400, 1.1875rem, 1.7, in the 41rem column on the plain ground.
- **Do** keep inline code neutral and the supporting hue out of running text.
- **Do** keep Hugo's default heading IDs; posts link to them.

### Don't:
- **Don't** tint the ground behind paragraphs or add a sticky colored band.
- **Don't** use red, pink or any hue that reads as an error or success state.
- **Don't** use pure white, pure black or neutral grey.
- **Don't** add a colored side stripe to cards or callouts; tint the whole block.
- **Don't** set prose in the sans or the monospace face.
- **Don't** load fonts or scripts from another host at runtime.
