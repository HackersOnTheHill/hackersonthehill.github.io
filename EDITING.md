# Editing the site

You can do all of this on github.com, in a web browser. You need a GitHub account
with permission to edit this repository.

**How the site is arranged:** each event is one page of ordinary text, and its folder
is its web address. `uk/2026/index.md` is hackersonthehill.org/uk/2026/. The menus,
homepage cards and lists of events build themselves from those folders.

**It's safe to try things, as long as you always choose "Create a new branch" when you
save.** You then see a preview first, and nothing is live until someone presses Merge.
The other choice, "Commit directly to the master branch", skips the preview.

## Change something on a page

1. Open the page's file. For London 2026, that's `uk`, then `2026`, then `index.md`.
2. Press the pencil ("Edit this file") and make your change.
3. Press **Commit changes**. Say what you changed and choose **Create a new branch**.
   Then press **Propose changes** and **Create pull request**. A pull request is a
   change waiting for approval.
4. Within a minute or two, a comment from Netlify appears with a **Deploy Preview**
   link. Open it and check your page, on your phone too.
5. If it looks right, press **Merge pull request**. It's live about a minute later.

## Add an event

1. Open `_templates/event.md` and copy everything in it.
2. Go back to the front page of the repository. Press **Add file**, then **Create new
   file**. For the name, type the place, the year and `index.md`, with slashes between
   them: `uk/2027/index.md`, or `us/dc/2027/index.md` in the US.
3. Paste, then fill it in. Only these lines at the top are required:

   ```
   ---
   layout: event
   title: Hackers in the House
   date: 2027-12-10
   summary: One sentence for the top of the page and for search results.
   ---
   ```

   Delete every other line and section you don't need, including the examples.
4. Finish with steps 3 to 5 above.

- **Not ready to show it?** Add the line `published: false` at the top. Delete the line
  when you're ready.
- **A second event in the same place and year** needs its own folder name, such as
  `us/dc/2027-winter/index.md`.

**After the event**, the site changes "Next" to "Last" and hides the Register button by
itself. You only need to add a few lines about how it went, and a photo if you have one.

## Add a photo

1. Ask first if people in it can be recognized, or if someone else took it.
2. Make it smaller if it's over 1 MB. About 1600 pixels wide is plenty.
3. Open the event's folder. Press **Add file**, then **Upload files**. If your page is
   still waiting in a pull request, first pick that branch from the menu at the top left.
4. Add a line to the page where the photo should go. The words in square brackets
   describe it for people who can't see it:

   ```
   ![About 40 people on the steps of a stone building](group.jpg)
   ```

To show several photos in pairs, put their lines together with no gaps and add
`{: .photo-grid}` right below. They look best cropped to the same shape:

```
![The gold dome of the Colorado State Capitol](dome.jpg)
![Hackers on the Hill Colorado stickers on a table](stickers.jpg)
{: .photo-grid}
```

## Older events

Events up to 2025 show the site exactly as it looked that year. Each one is saved in a
folder called `original`, such as `uk/2024/original/`. Please don't change anything in
those folders. Before the site is redesigned, the newer events need saving the same way.
Ask Claude to do that part.

## Add a place

Copy `_templates/series.md` into a new file named with the place's two-letter code, in
lowercase: `de/index.md` for Germany, or `us/tx/index.md` for Texas. Fill it in, then
add its first event. The place appears in the menu and on the homepage once it has one.

If there's no logo for the place yet, use the US one:
`/assets/img/hoth-us_lightmode.svg` and `/assets/img/hoth-us_darkmode.svg`.

## Move or rename a page

Old links should keep working, so add a line to `_redirects` with the old address, the
new address and `301`.

## Everything else

| To change | Edit |
|---|---|
| Questions and answers on the homepage | `_data/pages/index.yml` |
| Links in the Resources menu | `_data/nav.yml` |
| The banner across the top of the homepage | `_data/banners.yml` (`enabled: true` shows it) |
| A place's name, logo or introduction | that place's page, such as `uk/index.md` |

## If a red X appears

The site found a mistake, and the live site hasn't changed. On the pull request, press
**Details** beside the X and look for **THE SITE WAS NOT PUBLISHED**. The lines under it
name the file and say what to fix. The usual causes are:

- a date that isn't written year first, like `2027-12-10`
- a colon in a title or summary, which needs `"double quotes"` around the whole thing
- a photo or link whose name doesn't match exactly, including capital letters

Edit the file on the same branch, and the check runs again.

## Or ask Claude

Open this repository in Claude Code and say what you want in your own words: "Add the
2027 London event on December 10. The sign-up form is at …" It asks before saving anything.
