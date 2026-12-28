# CLAUDE.md

Guidance for Claude Code working in this repo. Short on purpose — read
`.github/copilot-instructions.md` for detailed style / CSS / JS
conventions, and `briefing.md` for the full mission context.

## What this site is for

Hackers on the Hill connects security researchers directly with
policymakers so legislation is shaped by people who see real-world
consequences firsthand. Running since 2017 (global since 2024: DC,
Ottawa, London, Colorado, Netherlands), it's an all-volunteer initiative
of I Am The Cavalry — non-commercial, no lobbying, no vendor pitches.
Tagline: *Technical Truth Meets Policy Power.*

This is important context when making judgment calls. The site is a
low-friction introduction for congressional and parliamentary offices, an
announcement and registration hub for upcoming events, a credible archive
of past work (PATCH Act, California SB-327, ETSI EN 303 645), and a
recruitment touchpoint for researchers. Favor clarity and trust over
cleverness or polish.

## Who edits this repo

The people making changes here are mostly volunteers — security
researchers and local event organizers — not professional web
developers or engineers. Some are comfortable with git and Markdown;
most are not comfortable with Liquid templates, CSS specificity,
Jekyll build internals, or software-planning jargon. A few may be
editing their first website.

Write for that audience:

- **Plans, commit messages, and explanations** in plain English. Spell
  out technical terms on first use in a session (e.g., "the front
  matter — the block of key/value lines between `---` markers at the
  top of the file").
- **Don't assume familiarity with software jargon.** Phrases like
  "definition of done," "scope creep," or "regression" will slide
  past most people here unnoticed. Describe the thing directly instead
  ("what finished looks like", "new work being quietly added", "a
  change that breaks something that used to work").
- **"I don't know" is a prompt to explain, not a blocker.** If a user
  doesn't know what `_redirects` is or what "the nav" means,
  offer a short answer and keep going. Default to a sensible guess
  rather than bouncing the question back.
- **Code comments only when a non-developer reader would benefit** —
  otherwise they're noise that someone will eventually have to re-read
  and wonder about.

The `/sprint-plan` skill exists partly for this reason: to let a
volunteer who's never touched Jekyll still ship a polished event page
safely, with Claude walking them through the choices in everyday
language.

## Two kinds of change

Most edits here are one of two shapes:

- **Content** — adding or updating an event (date, location, speakers,
  banner, archive). Usually driven by a local event organizer who owns
  the content but isn't a web developer. Each event is one page of ordinary
  text in a folder for its place and year, such as `uk/2026/index.md` or
  `us/dc/2026/index.md`. Places use two-letter codes, in lowercase. `EDITING.md`
  has the steps for changing a page and adding an event, photo or place. The
  menus, homepage cards and place pages (such as `uk/index.md`) build
  themselves from those folders. Older events, such as
  `uk/2024/`, show their original site, saved in the `original` folder beside
  the page (`layout: archive`).
- **Infrastructure** — site-wide structure, layouts, CSS, JS, data
  model, analytics, build. Usually driven by the maintainer. Touches
  `_layouts/`, `_includes/`, `assets/`, `_config.yml`, `docs/`,
  `.github/`.

The `/sprint-plan` skill asks which one applies up front, then walks
the user through a tailored intake, drafts a plan, waits for sign-off,
and executes with per-commit approval. Use it whenever the user wants
to plan and execute a sprint. Plans land in `.claude/plans/` and are
linked from `docs/BACKLOG.md`.

## Dev environment

Everyone can preview a change by opening a pull request: Netlify comments
with a preview link. `docker-compose up` → http://localhost:4000 also works
for anyone who has their own `docker-compose.yml`, which is deliberately not
in the repo. Never install Ruby on someone's computer. If you can't preview
a change, say so — don't silently skip it.

## Commit policy

Propose each commit and wait for approval. Don't auto-commit, don't use
`--no-verify`, don't amend published commits, and don't push without
being asked.

## Tone for any copy you draft

Match `briefing.md`: plain-language, evidence-led, no vendor-speak, no
hype. The Cavalry motto — *"The Cavalry isn't coming. It falls to us.
Safer. Sooner. Together."* — sets the register.

## Don't

- Don't change, add or remove any wording on the site without asking the
  maintainer first. Show the exact old and new words at the top of your message,
  never inside a longer summary. That includes headings, buttons, menus, taglines
  and text you were given to post. These are fine without asking, but still list them:
  - replacing "sign up" or "register" with "Get Notified" once an event has passed
  - making a link say which event it means, such as "Hackers on the Hill DC 2026"
  - details on the homepage cards
- Don't move text around on past event pages, or change their layout or style. Don't
  rebuild them either. The archive shows how each year's site really looked, and
  leaving it alone keeps the work down. Never edit anything in an `original` folder.
- Before a redesign, save every event that still uses `layout: event` first, or it will
  change with the rest of the site. Copy the finished page from the live site, with every
  file it loads, into an `original` folder beside `index.md`. Change its links to those
  files so they work from there. Then switch `index.md` to `layout: archive`, as in
  `uk/2024/index.md`, and compare the two versions on desktop and phone.
- Don't duplicate `.github/copilot-instructions.md` here; point to it.
- Don't introduce new frameworks, build tooling, or npm packages.
- Don't remove `CNAME`.
- Don't edit `assets/vendor/` unless explicitly upgrading a vendor lib.
