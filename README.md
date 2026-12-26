# Hackers on the Hill website

This is the public website for Hackers on the Hill. It’s a simple static site built with Jekyll (a static site generator) and uses basic HTML/CSS plus a little JavaScript. You don’t need to be a modern web expert to make updates.

**To change a page, add an event or add a photo, follow [EDITING.md](EDITING.md).** You only need a web browser. The rest of this file is for people changing how the site works.

## Preview a change
Open a pull request. Netlify builds the site and adds a comment with a preview link, usually within a minute or two.

`docker-compose up` also works, at http://localhost:4000, but only if you have your own `docker-compose.yml`. That file is deliberately not in this repository.

## What lives where
- `uk/`, `ca/`, `nl/`, `us/dc/`, `us/co/` → one folder per place, with one folder inside for each event. The folder is the web address.
- `_templates/` → starter pages for a new event or place.
- `_redirects` → old addresses and where they go now.
- `index.md` → the homepage. Its wording is in `_layouts/index.html` and `_data/pages/index.yml`.
- `_layouts/` → page templates: `event.html` for events, `series.html` for places, `index.html`, `base.html`.
- `_includes/` → reusable pieces: menus (`navbar.html`), homepage cards (`event-cards.html`), search and sharing details (`head.html`), footer.
- `_data/` → the homepage questions (`pages/index.yml`), the banner (`banners.yml`), the Resources menu (`nav.yml`), and links to older events that haven't moved into folders yet (`archives.yml`).
- `_plugins/check.rb` → looks for mistakes each time the site is built, and stops it going live if it finds one.
- `assets/css/main.css` and `assets/js/main.js` → styles and small scripts.
- `assets/vendor/` → other people's code (Bootstrap, AOS, Font Awesome). Avoid editing it unless upgrading.
- `CNAME` → domain mapping. Don't remove it.

`_data/events/`, `_data/regions.yml` and `docs/templates/` are left over from the old structure and will be removed.

## Design/behavior notes
- Look/feel: modern, clean, and minimal. The [Style Guide](/style-guide) has full details.
- Fixed header at the top; banners sit below it. Hero, Problem, About, and Events share a light background.
- Icons in Problem/What We Do are defined in `main.css` (48px size), using Font Awesome glyphs.
- Hover/motion: links are underlined by default (no lift). Buttons/cards use a slight lift/shadow. Animations respect “reduce motion” settings.
- JS is minimal: no nav scroll magic or galleries—just animations, banner pause, theme toggle, and sticky banner behavior.

## Deployment
Merging to `master` publishes the site to https://hackersonthehill.org through Netlify, about a minute later. If the mistake check stops it, the live site stays as it was.

## Need help?
Check `_includes/` and `_layouts/` for examples before adding new code. Keep changes small and simple. If unsure, follow existing patterns instead of inventing new ones.
