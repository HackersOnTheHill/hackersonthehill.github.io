# Sprint: One permanent folder per event

**Archetype:** Infrastructure
**Status:** Approved
**Created:** 2026-12-24
**Owner:** Site maintainer
**Launch-by:** 2027-01-31 (Stages 1 and 2; Stages 3 and 4 can follow)

## Goal

Every event, past or future, lives in one folder on the main branch and never
moves. Adding or fixing an event means editing one page of ordinary text.

## Why this matters

Two or three volunteers run this site. Today an event update can touch six
places, and archiving one means keeping a separate copy of the whole site. The
archive should also be something a policymaker can find through a search, and
right now it isn't.

## What we found

**Visitors see these today (checked on the live site, 2026-12-24)**

- The homepage still says "Next: December 11, 2026" with a Register button for
  London. The site only checks dates when it is rebuilt, and it was last rebuilt
  on October 14.
- The next rebuild will fix that date, but London will then vanish from the
  homepage and the Upcoming menu will be empty.
- Every page tells search engines that its title and official address are the
  homepage's. Event pages are unlikely to appear in search results on their own.
- There is no sitemap (the list of pages that search engines read).
- The image meant to appear when someone shares a link does not exist.

**The archives**

- Each `/archives/...` page is an empty frame around a separate site such as
  `2024.hackersonthehill.org`. Ten branches (separate copies of the site) feed
  those addresses.
- Three archive links open an old homepage, not the event: DC 2025, DC 2026 and
  Nederland 2026.
- The January 2025 DC event never had its own page. The 2025 copy of the site
  reuses the 2024 schedule.
- The site's own history starts in December 2019. The maintainer's public tweets
  fill in earlier DC tours, one of which (October 2017) the site never mentions.

**Hosting**

- The site runs on Netlify, not GitHub Pages. That helps: Netlify already builds
  each change, offers previews, and supports proper redirects. No new publishing
  job is needed.

## The design

```
uk/
  index.md            the series page: name, city, logo, short intro
  2024/index.md       one event
  2025/index.md
  2026/index.md       photos for an event go in its folder
ca/   nl/             other countries, by two-letter code
us/
  index.md            every US event, in both places below
  dc/2026/index.md
  co/2026/index.md
_templates/           starter event page and starter series page
```

**The folder path is the web address.** `uk/2025/` is
`hackersonthehill.org/uk/2025/`. Countries use two-letter codes, in lowercase, and
US places sit inside `us/`. `/uk/` and `/us/` keep their addresses. `/canada/`,
`/netherlands/` and `/colorado/` redirect to the new ones.

An event page looks like this:

```markdown
---
layout: event
title: Hackers in the House
date: 2027-12-10
summary: One sentence for the top of the page and for search results.
register: https://example.com/form
venue: Example Hall
address: 1 Example Street, London
---

## About This Event
Ordinary text.

## Schedule
### 9:30 AM | Doors open | Main entrance
Bring photo ID.

## FAQ
### Can I bring a guest?
Each attendee must register individually.
```

- The city and logo come from the series page. The map comes from the address.
- Leave out any section you don't need and it won't appear.
- Series pages, homepage cards and the Upcoming and Archive menus build
  themselves from the folders.
- The visitor's browser compares the event date with today's date, so an event
  moves from upcoming to past without anyone doing anything.

## What we tested

A trial version was built in a temporary folder. Nothing on the site changed.

| Test | Result |
|---|---|
| Four 2026 pages converted to plain text, compared with today's pages on desktop and phone, light and dark, FAQs open | Netherlands is identical to the pixel. Colorado, DC and London have the same layout; the only differences are curly apostrophes and "Friday" dropped from London's date |
| Same page viewed on December 11 and on December 12, with no rebuild | Changes from "Next / Register" to "Last / See the event" |
| New event added by creating one file | Appears on the homepage and the series page |
| Missing date, broken link, typing slip in the top lines | Each one stops the build, so the live site would stay as it was. The first two explain the fix in plain words; the typing-slip message still needs work |

**Not tested yet:** the menus, the Netlify preview, the redirects, and the
2020 to 2025 pages.

## Definition of good

- [ ] All 16 events below have a page at their new address, reachable from their
      series page
- [ ] Every old address below leads to the matching new page
- [ ] Each page has its own title, official address and summary, and is in the
      sitemap
- [ ] A new event can be added on github.com by creating one file
- [ ] No event information is kept in `_data/`
- [ ] One of the other editors has added a test event using only the guide

## Where every event goes

| Event | Date | Content comes from | Old addresses | New address |
|---|---|---|---|---|
| DC, January 2017 | 2017-01-13 | public tweets | none | no page |
| DC, October 2017 (BSides DC) | 2017-10-06 | public tweets | none | no page |
| DC 2018 | 2018-01-19 | public tweets | none | no page |
| DC 2019 | to confirm, probably January | the maintainer; a public tweet from 2019-01-11 says it was going ahead | none | no page |
| DC 2020 | 2020-01-30 | branch `2020` | `/archives/us-2020/`, `2020.` | `/us/dc/2020/` |
| DC 2022 | 2022-03-23 | branch `2022` | `/archives/us-2022/`, `2022.` | `/us/dc/2022/` |
| DC 2023 | 2023-01-19 | branch `2023` | `/archives/us-2023/`, `2023.` | `/us/dc/2023/` |
| DC 2024 | 2024-01-11 | branch `2024` | `/archives/us-2024/`, `2024.` | `/us/dc/2024/` |
| DC 2025 | 2025-01-09 | **no page existed** | `/archives/us-2025/`, `us-2025.` | `/us/dc/2025/` |
| Critical Effect 2025 | 2025-06-12 to 13 | branch `US-2025` (page says 2024 by mistake) | `/archives/us-2025-critical-effect/`, `us-2025./critical-effect` | `/us/dc/2025-critical-effect/` |
| DC 2026 | 2026-06-16 | main branch | `/us-2026/`, `/archives/us-2026/`, `us-2026.` | `/us/dc/2026/` |
| London 2024 | 2024-12-13 | branch `uk-2024` | `/archives/uk-2024/`, `uk-2024.` | `/uk/2024/` |
| London 2025 | 2025-12-12 | branch `uk-2025` | `/archives/uk-2025/`, `uk-2025.` | `/uk/2025/` |
| London 2026 | 2026-12-11 | main branch | `/uk/` (becomes the series page) | `/uk/2026/` |
| Ottawa 2025 | 2025-11-20 to 21 | branch `ca-2025` | `/archives/ca-2025/`, `ca-2025.` | `/ca/2025/` |
| Den Haag 2026 | 2026-05-08 | main branch | `/netherlands/`, `/archives/nl-2026/`, `nl-2026.` | `/nl/2026/` |
| Colorado 2026 | 2026-02-10 | main branch | `/colorado-2026/` | `/us/co/2026/` |

Names ending in a dot are short for `<name>.hackersonthehill.org`.

## Scope

**In scope:** the 16 events above, series pages, menus, homepage cards, search
tags, redirects, an editing guide, and removing what this replaces.

**Out of scope (deferred):**
- Any redesign. Series pages are new, but use the existing styles.
- Homepage text, the briefing page, Shark Tank and Dragons' Den pages.
- Dutch wording for the fixed labels on the Netherlands pages.

## Early history and answers from the maintainer

**DC, January 2025.** No schedule, recap or speaker list survives. The page will
hold only what we can confirm: the date, the place, and that it hosted the first
Cyber Policy Shark Tank.

**Ottawa, November 2024.** This was support for the Policy Village at BSides
Ottawa, not a separate Hackers on Parliament Hill event. It gets a line on the
Canada series page, not its own event page.

**2017 to 2019**, from the maintainer's public tweets:

| When | What the tweets say |
|---|---|
| Friday, January 13, 2017 | A Capitol tour led by a Congressional staffer, before ShmooCon. Two photos |
| Friday, October 6, 2017, 2:30 PM | A Capitol tour alongside BSides DC, with Nick Leiserson. Listed by the Atlantic Council |
| Friday, January 19, 2018, 8:30 AM | A Capitol tour before ShmooCon, led by staff of Rep. Jim Langevin. Two photos, one of the group |
| January 2019 | A third Capitol tour, confirmed by the maintainer. A tweet on January 11 says it was "gonna happen". ShmooCon ran January 18 to 20. The day still needs confirming |

A HackerOne tour of the Capitol on March 23, 2018 was private, so it isn't listed.

Use only photos the maintainer took or posted as their own. Several good ones
were posted by attendees and need their permission. Ask the maintainer before
publishing any photo where people can be recognized.

## Environment

`limited`: this cloud session can't run Docker. Ruby was already installed here,
so test builds ran in a temporary folder. Final checks will use Netlify previews.

## Tasks

Effort is Claude's working time. Your review will take longer than that and sets
the real pace.

### Stage 1: Fix what visitors see now

Small edits to the current site. Worth doing whatever happens with the rest.

### Task 1.1: Stop advertising the London event that has passed
**Priority:** High
**Effort:** a few minutes
**Status:** ✅ Completed (2026-12-25)
**Files:** `_data/events/2026-uk.yml`, `_data/pages/index.yml`, `_includes/navbar.html`

**Description:**
Show London as "Last: December 2026", replace its Register button, and put a
"Get notified" item in the Upcoming menu when nothing is scheduled.

**Verification:**
- The homepage shows five places, none with a past date marked "Next".
- The Upcoming menu is not empty.

### Task 1.2: Give every page its own title and address for search engines
**Priority:** High
**Effort:** a few minutes
**Status:** ✅ Completed (2026-12-25)
**Files:** `_includes/head.html`, `assets/img/`

**Description:**
Use each page's own title, address and summary. Remove the Colorado 2026 event
details that are currently attached to every page. Point link previews at an
image that exists.

**Verification:**
- `/uk/`, `/briefing/` and `/` each show a different title and address in the
  page source.
- The preview image address opens an image.

### Stage 2: Build the new structure

Built on a separate branch and reviewed as a Netlify preview, then switched on
in one step. The old archive links keep working throughout.

### Task 2.1: Event page and series page layouts
**Priority:** High
**Effort:** under 30 minutes for Stage 2 as a whole
**Status:** ✅ Completed (2026-12-26)
**Files:** `_layouts/event.html`, `_layouts/series.html`, `_templates/`

**Description:**
Turn the trial layouts into the real ones. Add an optional end date for two-day
events and an optional second button.

**Verification:**
- The four 2026 pages match today's pages on desktop and phone, light and dark.

### Task 2.2: Move the four 2026 events
**Priority:** High
**Status:** ✅ Completed (2026-12-26)
**Files:** `uk/`, `ca/`, `nl/`, `us/`, `us/dc/`, `us/co/`, `_redirects`, `_config.yml`

**Description:**
Create the series pages and convert the four 2026 events. Canada's series
page links to the existing Ottawa 2025 archive until Stage 3. Redirect
`/canada/`, `/netherlands/`, `/colorado/`, `/us-2026/`, `/colorado-2026/`,
`/archives/us-2026/` and `/archives/nl-2026/`.

**Verification:**
- The wording on each page matches the original.
- All seven old addresses land on the right page in the Netlify preview.

### Task 2.3: Menus and homepage cards that build themselves
**Priority:** High
**Status:** ✅ Completed (2026-12-26)
**Files:** `_includes/event-cards.html`, `_includes/navbar.html`, `assets/js/main.js`, `assets/css/main.css`

**Description:**
Build the cards and both menus from the folders, grouping the Archive menu by
place. Links to archives that haven't moved yet stay in the menu.

**Verification:**
- Setting the browser's date before and after an event changes its label.
- The menus work by keyboard and on a phone.

**Good to know:** if one place has two events coming up, its homepage card and
"Next" button move on to the second one at the next change to the site, not at
midnight. The menus and the list of events are always right.

### Task 2.4: Safety check and sitemap
**Priority:** Medium
**Status:** ✅ Completed (2026-12-26)
**Files:** `_plugins/check.rb`, `sitemap.xml`, `_config.yml`

**Description:**
Stop publishing when an event has no date or title, a link inside the site is
broken, or the top lines contain a typing slip. Say what to fix in plain words.
Uses no new packages.

**Verification:**
- Each mistake, made on purpose on a test branch, fails that branch's Netlify
  build with a clear message.
- `/sitemap.xml` lists every event page.

### Stage 3: Move the older events

One place at a time. Each finished place is live and complete, so we can pause
between them.

### Task 3.1: Save the older events inside the repo
**Status:** Built (2026-12-28)
**Files:** `us/dc/2020/` to `us/dc/2025-critical-effect/`, `uk/2024/`, `uk/2025/`, `ca/2025/`, `_layouts/archive.html`, `_redirects`

**Description:**
The maintainer wants the archive to show how the design has changed over the years, so
older events aren't rebuilt. Each one's finished pages are copied from its live site into
an `original` folder beside the event's page. Nothing builds or changes them after that.
No pages for the 2017 to 2019 tours.

The branches' history joins the main history in one commit that changes no files, so
deleting the branches loses nothing.

**Verification:**
- Each copy matches its live original pixel for pixel, on desktop and phone.
- Old `/archives/...` addresses land on the right page.

### Task 3.2: Retire the ten archive branches
**Status:** Todo, after Task 3.1 is live and checked
**Files:** none. This happens in Netlify and on GitHub

**Description:**
1. Delete the archive branches on GitHub.
2. In Netlify, attach the old addresses, such as `2020.hackersonthehill.org`, to the main
   site. The rules in `_redirects` then send visitors to the right page.

Start with one address and check it before doing the rest.

**Verification:**
- `2020.hackersonthehill.org` lands on `/us/dc/2020/`.
- `us-2025.hackersonthehill.org/critical-effect` lands on `/us/dc/2025-critical-effect/`.

### Before the next redesign
Save the four 2026 events the same way first. `CLAUDE.md` has the steps.

### Stage 4: Tidy up

### Task 4.1: Remove what this replaced
**Priority:** Medium
**Effort:** a few minutes
**Status:** Files removed (2026-12-28). Branches still to decide
**Files:** `_data/events/`, `_data/regions.yml`, `_layouts/region-redirect.html`, `_includes/event-location.html`, `_includes/event-schedule.html`, `_includes/event-faq.html`, `_includes/about.html`, `docs/templates/`

**Description:**
Delete the old files once nothing uses them. Propose a separate list of unused
branches (`2026-beta`, `2026-staging`, `staging`, `2026-nl`) for you to approve
before any are deleted.

**Verification:**
- The site builds with the files gone, and every built page is identical to before.

### Task 4.2: One-page editing guide
**Priority:** High
**Effort:** a few minutes
**Status:** Written. Still to be tried by another editor
**Files:** `EDITING.md`, `README.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `.claude/skills/sprint-plan/`

**Description:**
Explain how to fix a page, add an event and add a place, using only github.com.
Update the other instructions, which still describe the old structure. The README
also tells people to run `docker-compose up`, but the file it needs isn't in the
repo; point to Netlify previews instead.

**Verification:**
- Another editor adds a test event on a branch using only the guide.

## Testing checklist

- [ ] Desktop, tablet and phone widths, in light and dark themes
- [ ] Keyboard order through the menus and the new series pages
- [ ] Reduced-motion setting respected
- [ ] Contact form and notification sign-up still work
- [ ] Analytics still records visits
- [ ] Every address in the table above opened on the live site after each stage

## Rollback

Each stage is one merge that can be undone. Netlify can also restore the previous
version straight away. Archive branches are tagged before they change.

## Noticed along the way

Not part of this plan:

- `_config.yml` contains a Google Maps key that only the 2020, 2022 and 2023
  branches use. The repo is public, so restrict or delete the key in Google Cloud
  once those pages have moved.
- `.well-known/atproto-did`, the file that can prove a Bluesky handle, is in the
  repo but isn't published. This only matters if the handle doesn't already use
  a DNS record.

## Sign-off

- [x] Plan reviewed and approved by the site maintainer (Stage 1 to start)
- [x] New addresses agreed (`/uk/2025/`, not `/events/uk/2025/`)
- [ ] Branch deletions approved (Task 4.1)

## Revision log

- 2026-12-24: Plan drafted.
- 2026-12-25: Added the 2017 and 2018 tours and the maintainer's answers. Approved;
  Stage 1 started.
- 2026-12-26: Stage 1 live. Stage 2 built: the older events are listed on the new
  place pages from day one, linking to their current archives until Stage 3.
  Folders switched to two-letter codes (`uk`, `ca`, `nl`, `us/dc`, `us/co`) at the
  maintainer's request.
- 2026-12-26: Stage 2 live. Editing guide written ahead of Stage 3. Added the 2019
  tour, and left out a private 2018 one, after the maintainer's answers.
- 2026-12-28: Editing guide live. London 2024 and 2025 built, each with its own logo
  from that year.
- 2026-12-28: The maintainer turned down rebuilding older events, so Stage 3 is dropped
  and the London 2024 and 2025 originals go back. Every wording change made since
  Stage 1 was listed for the maintainer, and `CLAUDE.md` now says to ask first.
- 2026-12-28: Removed the old event files and page pieces that nothing uses. No change to
  any page on the site.
- 2026-12-28: The maintainer asked to keep the archive inside the repo instead of in
  branches, at addresses like `/uk/2024/`. Stage 3 now does that.
