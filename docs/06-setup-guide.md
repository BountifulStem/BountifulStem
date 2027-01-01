# Setup guide

Version 1.1, 2027-01-01. For the webmaster and developers.

This guide sets up everything needed to edit, preview and publish the website. Editors who only add stories can stop after Part 2.

| Part | What you get | Who needs it |
|-------|------------------------------------------------|-----------------------------------|
| 1 | A GitHub account with the right access | Everyone who edits |
| 2 | Editing in a web browser | Blogger, marketing, webmaster |
| 3 | The site running on your computer | Webmaster, developers |
| 4 | Outside services connected | Webmaster |
| 5 | A safe publishing setup | Repository administrator |

## Part 1: GitHub account and access

1. Create an account at [github.com](https://github.com/signup), or use your existing one. Use your own account. Do not share one.
2. Turn on two-factor authentication: select your picture, then **Settings**, **Password and authentication**.
3. Save the recovery codes somewhere safe and private.
4. Ask a repository administrator to invite you. They open the repository, then **Settings**, **Collaborators and teams**.
5. Accept the invitation from your email or from github.com/notifications.
6. Open [the repository](https://github.com/BountifulStem/bountifulstem). If you can see a pencil icon when you open a file in `src/news`, you can edit.

Suggested access levels:

| Role | GitHub access | Reason |
|---------------------------------|-----------|----------------------------------------------|
| Blogger, marketing | Write | Can add content on a branch and ask for review |
| Developer | Write | Can change code on a branch |
| Webmaster | Maintain | Can manage the repository day to day |
| Two trusted people, one of them a board member | Admin | Access and recovery. Two people prevents a lockout |
| Board members who only review | Read | Can read files and comment |

## Part 2: Edit in a browser

No software is needed.

1. Open a file, for example `src/news/`, then a story.
2. Select the pencil icon.
3. Make the change. The **Preview** tab gives a rough view of the text, not the real page design.
4. Select **Commit changes**.
5. Write a short description, such as "Correct date in Ghana story".
6. Choose **Create a new branch for this commit and start a pull request**.
7. Select **Propose changes**, then **Create pull request**.
8. Ask a reviewer to check it. When they merge it, the site publishes automatically.

Choosing "Commit directly to the main branch" publishes at once with no review. Use it only if your team has agreed to.

## Part 3: Run the site on your computer

### 3.1 Install two programs

| Program | Version | Where |
|----------------|------------------------------------|--------------------------------------|
| Git | Any current version | [git-scm.com](https://git-scm.com/downloads) |
| Node.js | **22.19 or newer** | [nodejs.org](https://nodejs.org), LTS version |

Node 22 is the minimum for the photo tool. The Cloudflare tool needs 22.19 or newer, so use that from the start. A code editor such as [Visual Studio Code](https://code.visualstudio.com) is helpful but optional.

Check both in a terminal:

```bash
git --version
```

```bash
node --version
```

### 3.2 Copy the site

```bash
git clone https://github.com/BountifulStem/bountifulstem.git
```

```bash
cd bountifulstem
```

```bash
npm ci
```

`npm ci` installs the exact package versions listed in `package-lock.json`. Use `npm install` only when you mean to change packages.

### 3.3 Preview it

```bash
npm start
```

Open [http://localhost:8080](http://localhost:8080). Pages refresh when you save a file. Press Ctrl+C in the terminal to stop.

### 3.4 Build it

```bash
npm run build
```

The finished site goes into `_site/`. Expect about 66 HTML files. Do not edit `_site/` and do not commit it. Each build creates it again.

### 3.5 Make your first change

1. Get the latest version:

   ```bash
   git switch main && git pull
   ```

2. Start a branch with a clear name:

   ```bash
   git switch -c fix-ghana-text
   ```

3. Edit, preview and build.
4. Save the change to Git:

   ```bash
   git add src && git commit -m "Correct the Ghana donations text"
   ```

5. Send it to GitHub:

   ```bash
   git push -u origin fix-ghana-text
   ```

6. Open the link that Git prints and create a pull request.

### 3.6 What is in the repository

| Path | Contents |
|-------------------------------|-----------------------------------------------------------|
| `src/news/` | Stories |
| `src/event/` | Events |
| `src/programs/` | Program pages |
| `src/leadership/` | Biographies |
| `src/legal/` | Policies |
| `src/*.njk` | Designed pages such as Home and Donate |
| `src/_data/site.json` | Menu, contact details, social links, partners and documents |
| `src/_data/gallery.json` | Photo gallery groups, photos and descriptions |
| `src/_data/redirects.json` | Old addresses |
| `src/_includes/` | Shared layouts and parts |
| `src/assets/` | Styles, script and fonts |
| `src/images/` | Photos, by year and month |
| `eleventy.config.js` | Build settings |
| `.github/workflows/deploy.yml` | Publishing steps |
| `docs/` | This documentation. It is not part of the website |

## Part 4: Outside services

Record who owns each account in a private place, not in this public repository.

| Service | What to check | Where it is set in the site |
|----------------|-------------------------------------------------|-------------------------|
| Donorbox | The campaign is active, the payout account is right, and the site's address is allowed if website limits are used | `donorbox` in `site.json` |
| FormSubmit | A test message arrives at info@bountifulstem.org. Press the activation link in the first email | `formAction` in `site.json` |
| Google Drive | Both PDFs are shared as "Anyone with the link: Viewer" | `resources` in `site.json` |
| YouTube | The video is Public or Unlisted and allows embedding | `src/index.njk` |
| Domain registrar and DNS | Who can sign in, renewal date, automatic renewal, two-factor authentication | Not in the repository |

**Finding a Google Drive ID:** in a link like `https://drive.google.com/file/d/ABC123/view`, the ID is `ABC123`.

## Part 5: Safer publishing (recommended)

Today, anyone with Write access can publish straight to `main`, without a pull request, a review or a check. An administrator can stop that.

1. Open **Settings**, **Rules**, **Rulesets**, then **New branch ruleset**.
2. Target the default branch.
3. Turn on **Require a pull request before merging** and set one approval.
4. Turn on **Block force pushes** and **Restrict deletions**.
5. Save it as **Active**.

### The build check

`.github/workflows/check.yml` builds the site for every pull request to `main`. It publishes nothing.

- **Green tick:** the site builds. You can merge after the review.
- **Red cross:** do not merge. Open **Details** to see which file caused the problem, correct it on the same branch, and the check runs again.

The check finds mistakes that stop the build, such as a missing photo or a broken settings file. It does not check wording, links or how the page looks.

To stop anyone merging when the check has failed, an administrator can edit the ruleset above, turn on **Require status checks to pass**, and add **Build website**. This has not been turned on.

## Setup problems

| What you see | Likely cause | What to do |
|--------------------------|--------------------------------|--------------------------------|
| `node: command not found` | Node.js is not installed, or the terminal was open during the install | Install it, then open a new terminal |
| "Unsupported engine" warning, or photo errors on Node 18 or 20 | Node.js is too old | Install the current LTS version |
| `npm ci` says the lock file does not match | `package.json` was changed by hand | Run `npm install`, then commit both package files |
| Port 8080 in use | Another copy is running | Close it. Eleventy also tries the next free port and prints the address |
| "ENOENT ... src/images" | A page names a photo that does not exist | Check the spelling, capitals and folder |
| Pushing gives 403 | No write access, or the wrong account | Check the invitation and the signed-in account |
| Changes do not show | Wrong file edited, or an old page is cached | Check you did not edit `_site/`. Then reload with Ctrl+Shift+R or Cmd+Shift+R |

## Setup checklist

- [ ] Two-factor authentication is on
- [ ] The local site opens at localhost:8080
- [ ] `npm run build` finishes without errors
- [ ] A test pull request was opened and closed
- [ ] A test form message arrived
- [ ] Account owners are recorded privately
