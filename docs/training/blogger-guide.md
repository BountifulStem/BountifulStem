# Training guide: Blogger

Version 1.1, 2027-01-01. No coding experience needed. Allow about an hour for your first story, and less after that.

**After this training you can:** prepare a story, upload photos, publish through a review, correct a mistake, add an event and add photos to the gallery.

**You need:** a GitHub account with Write access, and two-factor authentication. See Part 1 of the [setup guide](../06-setup-guide.md).

## How it works in one minute

Each story is one text file. You fill in a short form at the top, write the story below it, and ask someone to review it. When they approve, the website rebuilds itself. If something is wrong with the file, the old site stays up.

![The steps from a finished draft to a live story](../images/diagrams/flow-4-publish-story.png)

> **Where stories appear today:** under `https://bountifulstem.github.io/BountifulStem/new/`. After the move to bountifulstem.org, the same story will be at `https://bountifulstem.org/your-address/`.

## Before you write

- [ ] I know who, what, where, when and why
- [ ] Every number and quote has a source I can show the reviewer
- [ ] Everyone in the photos agreed to be shown
- [ ] For children, a parent or guardian's permission is recorded
- [ ] I am not naming a child, their school and their photo together without clear permission
- [ ] I have the right to use every photo

The GitHub repository is public. **A draft can be seen by anyone, even before it is approved.** Keep private details out of it.

## Lesson 1: Prepare the photos

1. Choose one wide photo as the cover, and any others for the story.
2. Resize them to 1600 to 1920 pixels wide. Keep each file below about 500 KB. The site makes smaller copies by itself.
3. Use JPG for photos.
4. Name them with small letters, numbers and dashes, such as `ghana-lab-opening-1.jpg`. Avoid spaces.

## Lesson 2: Upload the photos

1. Open the repository and go to `src/images`, then the year and the month.
2. Select **Add file**, then **Upload files**.
3. Drag in the photos.
4. Under **Commit changes**, choose **Create a new branch** and give it a name such as `story-lab-opening`.
5. Select **Propose changes**. If GitHub shows a pull request page, you can leave it for now. You will finish it in Lesson 4.

**The month folder does not exist?** Open this address, after changing the year and month, then upload:

```text
https://github.com/BountifulStem/bountifulstem/upload/main/src/images/2027/01
```

If that does not work, use the newest existing month folder. The folder name does not affect the page.

## Lesson 3: Write the story

1. Go to `src/news`.
2. Use the branch menu at the top left to pick the branch you made, such as `story-lab-opening`. **This keeps the photos and story together.**
3. Select **Add file**, then **Create new file**.
4. Name it with dashes, ending in `.md`, such as `new-lab-opens.md`.
5. Paste this template and replace the wording:

```markdown
---
title: "Headline of the story"
date: "2027-01-15"
permalink: "/new-lab-opens/"
image: "/images/2027/01/ghana-lab-opening-1.jpg"
excerpt: "One or two sentences for the story card."
---

The first paragraph says what happened, where, when and who was involved.

## A short heading

More of the story. Leave an empty line between paragraphs.

![Students building a robot at a classroom table](/images/2027/01/ghana-lab-opening-2.jpg)

![A teacher showing a student how to connect a sensor](/images/2027/01/ghana-lab-opening-3.jpg)

The last paragraph says what happens next.
```

### The form at the top

| Line | What to write | Watch for |
|---------|-----------------------------|---------------------------------------------------|
| `title` | A clear headline, best under 70 characters | Keep the quotation marks. For a quotation inside, use single marks |
| `date` | Year-month-day | Sets the order. **A future date does not hold the story back** |
| `permalink` | The web address | Start and end with `/`. It must be unique. Do not change it later |
| `image` | The cover photo | Starts with `/images/`, not `src/images/` |
| `excerpt` | One or two sentences | The card shows about 150 characters |

Keep both `---` lines.

### Writing marks

| To get | Type |
|----------------------------------------|--------------------------------------------------|
| Heading | `## Heading` |
| Smaller heading | `### Heading` |
| **Bold** | `**words**` |
| *Italic* | `*words*` |
| Link | `[words people see](https://example.org)` |
| Link to our own page | `[Donate](/donate/)` |
| List | `- item` on each line |
| Numbered list | `1. item` on each line |
| Photo | `![what the photo shows](/images/2027/01/name.jpg)` |

- Put an **empty line between photos** to get a neat grid. Without it, they do not form one.
- Do not use `# Heading`. The headline is already the main heading.

### Describing a photo

Say what matters in the photo, in one short sentence: "Three girls test a robot arm at a workshop table." Do not start with "Photo of". Someone who cannot see the photo will hear this text.

### Writing well for the web

- Put the news in the first two sentences.
- Use short paragraphs and plain words.
- Spell out a short form the first time: "Ghana Education Service (GES)".
- Give numbers with their place and date: "(number) computers, delivered to (district) in (month and year)".
- Make link words meaningful: "Read the camp report", not "Click here".
- End with one next step: donate, partner, attend or contact.

## Lesson 4: Ask for a review

1. Select **Commit changes**. Stay on the same branch.
2. Open the **Pull requests** tab. Select your open request, or **Compare & pull request** if you have not made one.
3. Give it the title of the story.
4. In the description, write where the facts came from, and that photo permission is recorded. Do not include private details.
5. Choose a reviewer on the right.
6. If they ask for changes, edit the file **on the same branch**. The request updates itself.
7. The reviewer selects **Merge pull request**. If you have the job of merging, wait for their approval.

## Lesson 5: Check the live story

1. Open the **Actions** tab. Wait for a green tick, usually a few minutes.
2. Open **News & Stories** and select your story.
3. Check the cover, headline, date, photos and every link, on a phone too.
4. Send the link to the marketing team.

A red mark means the build stopped and your story is not live. The site is safe. See the table below, or ask the webmaster.

## Fixing or removing a story

- **Fix:** open the file, select the pencil, correct it on a new branch, and ask for a review.
- **Remove:** open the file, then the three-dot menu, **Delete file**. Ask the webmaster to add a redirect if the link was shared. Deleting does not erase it from GitHub's history.

## Adding an event

Create a file in `src/event`, such as `spring-robotics-day.md`:

```markdown
---
title: "Spring Robotics Day"
start: "2027-03-20 09:00:00"
end: "2027-03-20 15:00:00"
allDay: false
venue: "Venue name"
country: "Ghana"
image: "/images/2027/03/robotics-day.jpg"
permalink: "/event/spring-robotics-day/"
---

What will happen, who it is for, and how to register.
```

- Use the 24-hour clock and the local time of the event. State the time zone in the text if people join from elsewhere.
- The event shows as upcoming until the site is rebuilt after it ends. Ask the webmaster to run a rebuild.

## Adding photos to the gallery

The Photo Gallery page is filled from one file, `src/_data/gallery.json`. Each group has a title, a sentence, a link and a list of photos.

1. Check permission for everyone in the photo. Prefer group and activity photos to close-ups of one child.
2. Upload the photo as in Lesson 2. If it is already on the site, use that file.
3. Open `src/_data/gallery.json` on the same branch and select the pencil.
4. In the right group, add a line under `"photos": [`:

```json
{ "src": "/images/2027/01/team-photo-1.jpg", "alt": "Students test a robot on a practice field" },
```

5. Keep the comma after every line except the last one in the group.
6. Ask for a review as in Lesson 4. After it is published, press the photo and check that the viewer opens it.

- The `alt` text is also shown under the large photo, so visitors read it. Do not put a child's name in it.
- To remove a photo, delete its line. If someone withdrew permission, tell the webmaster, because the photo may be used on other pages too.

## Common mistakes

| What you see | Cause | Fix |
|---------------------------|----------------------------------|-----------------------------|
| Red mark, "ENOENT" and a photo name | The photo name or folder is wrong | Compare every letter, including capitals and `.jpg` or `.jpeg` |
| Red mark, "front matter" or "YAML" | Missing quotes or `---` in the form | Compare with the template |
| Red mark, "DuplicatePermalink" | Another page has the same address | Change `permalink` |
| Red mark after a gallery change, "JSON" | A comma or quotation mark is missing or extra | Compare with the lines around it |
| Photos stacked, not in a grid | No empty line between them | Add one |
| Empty space on the story card | No cover photo | Fill in `image` |
| Story is not first in the list | Its date is older than others | Check the `date` |
| The page is not there | The run has not finished, or you are on the old main address | Check Actions, then look under `/new/` |

## Practice

1. Create a story called "Practice story" on a new branch, with one photo already on the site.
2. Open a pull request and ask the webmaster to look at it.
3. Fix one thing they suggest.
4. **Close** the request without merging, then delete the branch.

You are ready when you can do this without the guide.
