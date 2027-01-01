# Training guide: Webmaster

Version 1.1, 2027-01-01. Comfortable with web tools. No programming needed for most tasks.

**After this training you can:** review and publish changes, update site-wide settings, manage redirects, look after outside services and handle problems.

**First complete:** the [setup guide](../06-setup-guide.md), Parts 1 to 4, and the [blogger guide](blogger-guide.md).

## Your role

| You look after | You do not decide alone |
|-----------------------------------------|-------------------------------------------------|
| Reviewing and publishing changes | Policies, tax status and financial figures |
| Menu, contact details, documents and redirects | New services that collect personal data |
| Checking forms and donations work | Changing the domain or donation service |
| Access to GitHub and hosting | Large design changes |
| Reports to the board | Use of a child's photo without recorded permission |

## Lesson 1: Know the site

| To change | Open |
|------------------------------------------------------|------------------------------------|
| A story | `src/news/` |
| An event | `src/event/` |
| A program page | `src/programs/` |
| A biography | `src/leadership/` |
| A policy | `src/legal/` |
| Menu, phone, email, address, social links, partners, documents | `src/_data/site.json` |
| Photo gallery | `src/_data/gallery.json` |
| Humanitarian Expeditions | `src/humanitarian-expeditions.njk`. Add dates, prices or partners only after the board confirms them |
| Old addresses | `src/_data/redirects.json` |
| Home, About, Donate, Partners, Contact and other designed pages | `src/*.njk` |
| Colors and spacing | `src/assets/css/site.css`, with a developer |

**Exercise:** find the file for the Mozambique page, the Donate page and the footer phone number.
**Answers:** `src/programs/mozambique-beira.md`, `src/donate.njk`, `src/_data/site.json`.

## Lesson 2: Review and publish

1. Open **Pull requests** and select one.
2. Open **Files changed**. Red was removed and green was added.
3. Check these points:
   - [ ] Facts have a source, and photo permission is confirmed
   - [ ] No private information
   - [ ] `title`, `date`, `permalink` and `image` are filled in
   - [ ] The address is new, or unchanged for an old page
   - [ ] Photos are a sensible size and have descriptions
   - [ ] Links go to the right place
4. For anything more than a text change, build it on your computer:

   ```bash
   git fetch && git switch BRANCH-NAME && npm ci && npm start
   ```

5. Comment, ask for changes or approve.
6. Select **Merge pull request**, then **Confirm merge**.
7. Open **Actions** and wait for the green tick.
8. Check the live page on a phone and a computer. Then delete the branch.

GitHub builds the site for every pull request. Merge only when **Build website** shows a green tick. If it shows a red cross, open **Details** to see which file to correct. The check does not read wording or test links, so a person must still review.

## Lesson 3: Change site settings

`site.json` is strict. Change only the words between quotation marks. Keep every comma and bracket.

**Contact details.** Change both phone lines together:

```json
"phone": "+000 00 000 0000",
"phoneHref": "+000000000000",
```

`phone` is what people see. `phoneHref` is what the link dials: only `+` and digits, and no `(0)`.

**Add a menu item.** Copy a line in the right group, change it, and put a comma between items but not after the last one:

```json
{ "title": "Ghana", "url": "/ghana/" },
{ "title": "New Program", "url": "/new-program/" }
```

The header is nearly full on small laptops. After any change to the top-level menu, check widths of 1201 and 1280 pixels.

**Add an official document to the Resource Center:** (for reports and research, see Lesson 4)

1. Upload the PDF to a Google Drive folder owned by the foundation.
2. Set sharing to **Anyone with the link: Viewer**.
3. Copy the ID from the link, which is the part between `/d/` and `/view`.
4. Add an entry under `resources`:

```json
{ "title": "Document name", "summary": "One sentence.", "driveId": "PASTE-ID-HERE" }
```

5. After publishing, open it in a private window.

**Add a partner:** get the partner's agreement first. Without a logo, add only the name:

```json
{ "name": "Partner Name" },
```

**Add a partner's logo:** upload the full, uncropped file to `src/images/`, then add `logo` to that partner:

```json
{ "name": "Partner Name", "logo": "/images/2027/01/partner-name.png" },
```

The logo replaces the name on Home and Partners. If the logo has no words in it, such as a school mascot, add `"showName": true` to show the name as well. The `name` is still read aloud by screen readers, so keep it correct. To remove a partner, delete its line, and check the sentence that lists partners in `src/partners.njk`.

**Change a social link:** edit its `url` under `socials`. Press the icon after publishing to check it.

**Change the gallery:** see "Adding photos to the gallery" in the [blogger guide](blogger-guide.md).

**Remove a photo on request, the same day:**

1. Search the repository for the photo's file name. It may be used on several pages.
2. Remove it from `gallery.json` and every other page.
3. Delete the image file, and any copy of it with another name.
4. Publish, then check the pages.
5. Tell the board contact. Older versions stay in GitHub's history, and removing those needs a developer.

**Check your work:** a mistake in this file stops the build. The live site is not harmed.

## Lesson 4: Programs, biographies and policies

**New program:** create `src/programs/name.md`:

```markdown
---
title: "Program name"
date: "2027-01-15"
permalink: "/program-name/"
region: "Africa"
image: "/images/2027/01/photo.jpg"
excerpt: "One or two sentences."
---

### Section heading

Text.
```

Then add it to the menu in `site.json`. Region pages such as `/africa/` are written by hand, so ask a developer to add it there too.

Give every new biography, policy and event its own `description`. Search engines and link previews use it. Programs and stories use `excerpt` instead.

**Curriculum, research or a publication:** create `src/research/name.md`. It appears on the Curriculum & Assessment Research page by itself:

```markdown
---
title: "Title of the work"
kind: "publication"
type: "Journal article"
year: "2027"
authors: "Family name, A., & Family name, B."
summary: "One or two plain sentences: what you found and why it matters to a teacher."
driveId: "PASTE-ID-HERE"
permalink: "/research/short-name/"
---

## Summary

Who took part, what was done, what was found, and what it cannot tell us.
```

| Field | What to enter |
|--------------|----------------------------------------------------------------------|
| `kind` | `curriculum`, `assessment`, `study` or `publication`. It chooses the group. Any other word stops the build |
| `title`, `summary` | Always needed |
| `type`, `year`, `authors` | Shown to readers. The citation appears when both `authors` and `year` are filled in |
| `funder`, `status` | Optional. For example, `status: "Ongoing"` |
| `driveId` | The PDF in Google Drive, shared as **Anyone with the link: Viewer** |
| `permalink` | The address of its own page. Keep it the same for ever, because people will cite it |

To list something that lives elsewhere, such as RoboPath, use `link`, `linkText` and `permalink: false` in place of `driveId` and `permalink`. See `src/research/robopath.md`.

Before you publish:

1. Every author agrees, and the names are in the right order.
2. No student can be identified from names, photos, small groups or school details.
3. If a journal published it, its rules allow a public copy. If not, use `link` to send readers to the journal.
4. The PDF has real text that can be selected, headings, and descriptions on its charts and pictures.
5. A second person has checked the figures.

The introduction to each group, and the note shown when a group is empty, are in `src/_data/researchKinds.json`.

**Leadership:** create `src/leadership/name.md`:

```markdown
---
name: "Full Name"
photo: "/images/2027/01/full-name.jpg"
order: 9
linkedin: "https://www.linkedin.com/in/their-profile/"
description: "One sentence for search results, about 150 characters."
permalink: "/full-name/"
---

Biography.
```

`order` sets the position. `linkedin` is optional: leave the line out if there is no profile, or if you are not sure it is the right person. If there is no biography yet, use `permalink: false`. The person then appears without a link. When someone leaves, delete the file and redirect the old address to `/our-leadership/`.

**Policies:** change only with approval, and update the `updated` date.

## Lesson 5: Moving or removing a page

Never let a shared address stop working. Add the old address to `redirects.json`:

```json
{ "from": "/old-address/", "to": "/new-address/" }
```

Both start and end with `/`. Remove the old page, or change its `permalink`, in the same pull request. Then open the old address and check it moves to the new page.

## Lesson 6: Forms and donations

**Test a form every month:**

1. Open Contact and send a message that begins "TEST".
2. Check for the thank-you message.
3. Check info@bountifulstem.org, including spam.
4. If FormSubmit asks for activation, press the link in its email and test again.

**Change where messages go:** edit `formAction` in `site.json`. The new inbox must be activated.

**Donations:** the form comes from Donorbox. Change amounts, wording, receipts and payout details in Donorbox, not on the site. Change `donorbox` in `site.json` only if the campaign's address changes, then check that the form loads.

## Lesson 7: Regular work

| When | Task | Time |
|------------------|----------------------------------------------------------|--------------|
| After each change | Check the run and the live page | 5 minutes |
| Weekly | Check Home, Donate, Contact and the mailbox | 10 minutes |
| Monthly | Form test, rebuild after events, open issues | 30 minutes |
| Every three months | Packages, outside links, access list, board report | 2 to 3 hours |
| Every year | Domain, policies, figures, leadership, DNS export | Half a day |

Times are estimates. The full list is in the [support guide](../08-deployment-and-support-guide.md).

## Lesson 8: When something breaks

![Webmaster steps for handling a problem](../images/diagrams/flow-5-incident.png)

1. Is the site down, or are donations broken? Tell the board contact now.
2. Did something just change? Open the merged pull request and select **Revert**.
3. Otherwise, use the problem tables in the [support guide](../08-deployment-and-support-guide.md).
4. Record what happened on the Defects sheet of the [testing matrix](../05-testing-matrix.xlsx).

**Exercise:** a blogger's story turned the run red with "ENOENT ... 2027/01/Lab.JPG". What is wrong?
**Answer:** the story names a photo that does not exist with that exact name. Often the file is `lab.jpg` and the story has different capitals. The live site is unaffected.

## Lesson 9: Access

- **New person:** give the lowest access they need, check two-factor authentication, and send them their guide.
- **Someone leaves:** remove GitHub, Donorbox, Drive, mail, social, hosting and registrar access that day.
- **Every three months:** compare the access list with the people who still help.

## First month plan

| Week | Aim |
|--------|----------------------------------------------------------------------------------|
| 1 | Finish setup. Read the support guide. Get access to every service |
| 2 | Publish one small correction and review one story |
| 3 | Finish the "Not run" tests that do not need board approval |
| 4 | Practice a rollback. Send the first report to the board |

## Ready to work alone?

- [ ] I reviewed and published a change
- [ ] I edited `site.json` without breaking the build
- [ ] I added a redirect and tested it
- [ ] I added a gallery photo and a partner name on a test branch
- [ ] I read a failed run and found the cause
- [ ] I reverted a change
- [ ] I tested a form from start to finish
- [ ] I know who to call in an emergency
