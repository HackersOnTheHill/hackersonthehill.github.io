# Copilot instructions for Hackers on the Hill

Purpose: Make LLM designers/developers productive in this Jekyll static-site repo with minimal re-learning, low maintenance, and a focus on simplicity so that human designers/developers/maintainers can easily understand and modify the code.

## Principles
- Simple > clever. Reuse existing patterns; avoid new frameworks.
- Modern, clean, minimal: fewer elements, ample whitespace, consistent accents (`--accent-primary #6A4B9A`, `--accent-secondary #B59ADB`), body in Noto Sans.
- Favor docker-compose; avoid local Ruby wrestling.
- Small, well-explained changes; keep motion low and respect `prefers-reduced-motion`.
- Do not revert or overwrite user-made changes; preserve manual edits and ask before modifying anything that looks recently changed.
- Pre-change check: review files for manual fixes and examine conversational statements to verify any proposed edits (even hypothetical) do not undo them; if unsure, ask before suggesting alternatives.
- When proposing design refactors, provide counts/impact summary first (e.g., how many rules/lines are affected) before applying edits.
- When adding new features, propose minimal viable options that align with existing patterns and the goal of modern, clean, minimal design; avoid introducing large new systems or dependencies.
- When asked to provide recommendations, suggestions, or guidance, draw from common patterns in sites with the same simple, modern, clean, minimal aesthetic.

## Run/Test
- Open a pull request: Netlify builds it and comments with a preview link.
- `docker-compose up` → http://localhost:4000 works only for people with their own `docker-compose.yml`, which is deliberately not in the repo.
- Never: `bundle exec jekyll serve --livereload --host 0.0.0.0`.
- Netlify publishes `master`.

## Layout & spacing patterns
- Fixed header (~50px). Sections start below it; banners use margin-top to clear header.
- Backgrounds: hero/problem/about/events use `--bg-secondary` off-white; cards generally use `--bg-primary` white.
- Section padding utilities: `.section-padding-lg` (hero), `.section-padding`, `.section-padding-sm`.
- Grid structure: `container -> row -> col-*`; avoid mixing container/cols on same element.
- Icon sizing: 48px for Problem/What We Do icons; color inherits `--accent-primary`.

## Components
- Banners: `_includes/event-banner.html`, included in index, with its words in `_data/banners.yml`; sticky fade handled in JS. Info bar in index shares styling.
- About/Problem: icon grids (no cards) with centered headings.
- Events: `.location-card` (12px radius, light shadow, accent top rule). `_includes/event-cards.html` builds the cards from the event folders.
- Navbar: `_includes/navbar.html`; fixed header. The Upcoming and Archive menus build themselves from the event folders.

## CSS conventions (assets/css/main.css)
- Use defined variables only (`--accent-primary`, `--accent-secondary`, `--bg-secondary`, etc.).
- Border radius: 8px controls, 12px cards; transitions 0.2s micro, 0.3s standard.
- Links: underlined by default; thicker on hover/focus. Buttons/cards handle lift/shadow; don’t add new hover systems.
- Vendor assets: self-hosted in `assets/vendor/`; Font Awesome glyphs embedded in CSS. Don’t edit vendor files unless updating.

## JS conventions (assets/js/main.js)
- Only: AOS init, banner pause when modal open, theme toggle, banner sticky fade, marking past events by the visitor's date. Do not reintroduce template behaviors (nav scroll state, gallery sliders, ticket modals).

## Content/data
- Main page: `index.md` with `layout: index`; its questions are in `_data/pages/index.yml`.
- Events: one page each, in a folder for place and year (`uk/2026/index.md`, `us/dc/2026/index.md`), with `layout: event`. All the details are at the top of the page; photos sit beside it. Don't put event details in `_data/`.
- Older events: `layout: archive`, which shows the saved site in the `original` folder beside the page. `title` is the browser tab; `event_title` is the name in lists. Never edit the saved files.
- Places: `layout: series` (`uk/index.md`). The list of events builds itself.
- `_plugins/check.rb` stops the build if it finds a mistake. If you add a setting that every page needs, add it there too.
- Head/meta: `_includes/head.html`.

## Workflows to remember
- Add or change an event, photo or place: follow `EDITING.md`.
- Archive an event: nothing to do. Past events stay at the same address, and the menus and cards update themselves. Don't create a branch for it. Before a redesign, save it as described in `CLAUDE.md`.
- Move a page: add the old address to `_redirects`.
- Add/adjust banner: edit `_data/banners.yml`; ensure margin-top clears fixed header.
- Add icon: define glyph in the Font Awesome section of `main.css` (`.fa-name::before { content: "\fXXX"; }`).
- Images: add `width`/`height` and `loading="lazy"` to non-critical images; keep `CNAME`.

## Common gotchas
- Fixed header overlay: elements after it may need explicit margin/padding equal to header height.
- Bootstrap utilities often have `!important`; override with specificity/`!important` as needed.
- CORS in Docker: self-host assets instead of CDN if issues appear.
- Don’t remove `CNAME`; don’t pin Ruby differently without updating docker image/compose.

If something seems new, propose the minimal option and reuse recent patterns in `_layouts/index.html` and `assets/css/main.css`.
