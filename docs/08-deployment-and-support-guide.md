# Deployment, technical and support guide

Version 1.1, 2027-01-01. For the webmaster and whoever provides technical support.

This guide explains how publishing works, how to keep the site healthy, and what to do when something breaks.

## 1. Quick reference

| Need | Where |
|----------------------------------|--------------------------------------------------------|
| Current version | [bountifulstem.github.io/BountifulStem/new/](https://bountifulstem.github.io/BountifulStem/new/) |
| First copy from WordPress | [bountifulstem.github.io/BountifulStem/](https://bountifulstem.github.io/BountifulStem/) |
| Source files | [github.com/BountifulStem/bountifulstem](https://github.com/BountifulStem/bountifulstem) |
| Publishing runs | [Actions](https://github.com/BountifulStem/bountifulstem/actions) |
| Reported problems | [Issues](https://github.com/BountifulStem/bountifulstem/issues). These are public |
| Tests and defects | [05-testing-matrix.xlsx](05-testing-matrix.xlsx) |

| Technology | Version |
|---------------------|---------------------------------------------------------------------|
| Eleventy | 3.x (3.2.0 when this was written) |
| Eleventy Image | 7.x |
| Node.js | 22 in publishing. Use 22.19 or newer on your computer |
| Hosting | GitHub Pages. Cloudflare is proposed |

## 2. How publishing works today

1. A change reaches `main`, by merging a pull request or by a direct commit.
2. GitHub Actions starts **Deploy to GitHub Pages**.
3. It builds the site twice: the Git tag `original` for the main address, and `main` for `/new/`.
4. If both builds succeed, the site is replaced. If either fails, the current site stays.
5. A typical run takes a few minutes. It can take longer when GitHub is busy.

If several changes arrive close together, a waiting run may be replaced by a newer one. The newest includes all earlier changes, so a "cancelled" run is not always a problem. Look at the latest run.

### Release checklist

- [ ] The change was reviewed by someone else
- [ ] Facts, figures and photo permissions were confirmed
- [ ] `npm run build` finished without errors
- [ ] The page was checked on a phone width and a computer
- [ ] The Actions run is green after merging
- [ ] The live page, Home and Donate open

### Publish again without a change

Do this after an event has passed, so that it moves to "Past events". Open **Actions**, **Deploy to GitHub Pages**, **Run workflow**, choose `main`, then **Run workflow**.

### Put the approved version at the main address

If the board approves the new version before a Cloudflare move, edit `.github/workflows/deploy.yml` on a branch:

1. Delete the whole step named "Build original version (site root)".
2. Replace the step named "Build improved version (/new/)" with:

   ```yaml
         - name: Build site
           run: npx @11ty/eleventy
           env:
             PATH_PREFIX: ${{ steps.pages.outputs.base_path }}/
   ```

3. Merge, then check the main address. Links to `/new/` will stop working, so tell anyone who uses them.

## 3. Undoing a change

| Situation | Steps |
|----------------------------------------|--------------------------------------------------|
| The change came from a pull request | Open the merged pull request, select **Revert**, then merge the new pull request it creates |
| Someone committed straight to `main` | On your computer: `git switch main`, `git pull`, `git revert <commit>`, `git push`. If `main` is protected, do it on a branch |
| You need the old site back quickly on GitHub Pages | In **Actions**, open the last good run and select **Re-run all jobs**. Then revert the change, or the next run will bring it back |
| The site is on Cloudflare | Open the Worker, **Deployments**, three-dot menu, **Rollback**. Then revert on GitHub |

Never use force push on `main`. It can erase other people's work.

## 4. Fixing common problems

### Publishing failed

Open the red run in **Actions**, open the failed step, and read the first line that mentions an error or a file name.

| Message includes | Meaning | Fix |
|--------------------------|--------------------------------|--------------------------------|
| `ENOENT: no such file or directory` and an image path | A page names a missing photo | Upload the photo, or correct the name. Capitals matter |
| `Having trouble reading front matter` or `YAMLException` | The block between the `---` lines is badly written | Put quotes around titles, especially with a colon. Check both `---` lines |
| `DuplicatePermalinkOutputError` | Two pages use one address | Give one of them a different `permalink` |
| `SyntaxError` and a `.json` file | A comma, quote or bracket is wrong in `site.json` or `redirects.json` | Undo the last edit and try again carefully |
| `Template render error` | A design file has a coding mistake | Ask a developer, or revert |
| `npm ci` error | Package files do not match, or the package service is down | Try the run again. Then ask a developer |
| The run waits for a long time | GitHub is busy or has an outage | Check [githubstatus.com](https://www.githubstatus.com). Wait before starting more runs |

### The site has a problem

| Problem | Check first | Then |
|--------------------|---------------------------------|------------------------------------|
| Site does not open | Another network and phone | Host status page, then domain renewal and DNS |
| One page is missing | The address, including the last `/` | Was the file or its `permalink` changed? Add a redirect |
| Change is not visible | Is the run green? Are you on `/new/`? | Reload fully or use a private window |
| Page has no styling | Did the last run change the address prefix? | Check `PATH_PREFIX` in the publishing steps |
| Photo is missing | File name, capitals and folder | Correct the path |
| Photos are not in a grid | An empty line is needed between photos | Add the empty line |
| A gallery photo opens on its own page, not in the viewer | JavaScript is off, or `site.js` did not load | Reload. Check the browser's error list |
| A partner shows as a name, not a logo | `site.json` has no `logo` for it | Add the approved logo file |
| Event is in the wrong list | The list is made when the site is built | Run the workflow again |
| Donation form is blank | Another browser, with blockers off | Donorbox status and campaign, then the `donorbox` address in `site.json` |
| Form messages do not arrive | Spam folder, then an activation email from FormSubmit | Send a test. Check `formAction` in `site.json` |
| PDF asks for a sign-in | Sharing settings in Google Drive | Set "Anyone with the link: Viewer" |
| Link preview has the wrong picture | The site's preview pictures point to bountifulstem.org | This works only after the domain shows this site |

## 5. Routine care

The timings are suggestions. Adjust them to the time your team has.

| When | Task |
|--------------------|----------------------------------------------------------------------|
| After every change | Release checklist above |
| Weekly | Open Home, Donate and Contact. Check the info@ mailbox and spam folder |
| Monthly | Send a test form message. Run the workflow if events have passed. Review open issues |
| Every three months | Update packages. Check outside links, access lists and the defect list. Report to the board |
| Every six months | Practice a rollback. Repeat accessibility and speed checks |
| Every year | Confirm domain renewal and payment card. Review policies, leadership and figures |

### Updating packages

On 2027-01-01 the steps below cleared 8 high-severity findings, and the built site was the same, file for file. New findings appear over time, so repeat this every three months. These tools run only while the site is being built, and are not sent to visitors. The first WordPress copy is built from the `original` tag with its own older packages, which this does not update. Those go away when that copy is retired.

1. Create a branch and run:

   ```bash
   npm audit
   ```

2. Apply updates that stay within the current major versions:

   ```bash
   npm audit fix
   ```

3. Build, and check that about 64 pages are created.
4. Check Home, a story, a program, Events and Donate.
5. Merge after review. Do not use `npm audit fix --force` without a developer, because it can install versions that break the build.

## 6. Backups

| What | Where the copy is | Extra step |
|-----------------|-------------------------|-----------------------------------------------|
| Site source and photos | GitHub, and every computer with a clone | Every three months, download a ZIP: **Code**, **Download ZIP** |
| Donor records | Donorbox | Export on the schedule the board sets. Store privately |
| Messages | info@ mailbox | Covered by the mail service |
| Document and research PDFs | Google Drive | Keep originals in a foundation-owned folder |
| DNS records | DNS provider | Export after each change |
| WordPress | Old host | Keep a full backup before cancelling |

A full clone keeps the entire history:

```bash
git clone --mirror https://github.com/BountifulStem/bountifulstem.git
```

## 7. Security

The full picture is in the [security architecture](09-security-architecture.md). The daily rules are:

- Every person uses their own account with two-factor authentication.
- Keep at least two administrators on GitHub, Donorbox, Cloudflare and the domain registrar.
- Never put passwords, keys, donor details or personal phone numbers in the repository. It is public, and history keeps deleted files.
- If a secret is published by mistake, **change it at once** in the service it belongs to. Deleting the file is not enough.
- Remove a person's access on the day they leave: GitHub, Donorbox, Google Drive, mail, social accounts, Cloudflare and the registrar.
- Be careful with email asking you to renew the domain or sign in. Go to the service directly.

## 8. Support levels (proposed)

The board should confirm these targets and the people behind them.

| Level | Examples | Suggested first response | Suggested action |
|--------|---------------------------------------|---------------|----------------------------|
| 1. Urgent | Site down, donations broken, private data exposed, site defaced | Same day | Roll back or contain, and tell the board contact |
| 2. High | Forms not delivering, main page broken, wrong legal or donor information | 1 working day | Fix ahead of other work |
| 3. Normal | Broken link, wrong photo, layout fault | 3 working days | Fix in the next update |
| 4. Request | New page, new wording, design idea | 5 working days | Plan with the webmaster |

### What to include in a report

1. The page address
2. What you expected, and what happened
3. Date, time, device and browser
4. A screenshot, without private information
5. Whether it happens again in a private window

Do not post donor or personal details in a public GitHub issue. Email them instead.

### Who to contact

Keep the completed table privately.

| Area | First contact | Backup | Service help |
|-----------------------------|----------------|--------------|-------------------------------|
| Website content | To be named | To be named | |
| Publishing and hosting | To be named | To be named | [GitHub Support](https://support.github.com) |
| Donations | To be named | To be named | Donorbox support, from inside the account |
| Email and domain | To be named | To be named | Registrar and mail provider |
| Board contact for urgent problems | To be named | To be named | |

## 9. Incident steps

1. **Confirm.** Check from a second device and network.
2. **Classify.** Use the levels above.
3. **Tell people.** For level 1, contact the board representative now.
4. **Contain.** Roll back, or remove the faulty content.
5. **Find the cause.** Check the latest change, the Actions log and outside services.
6. **Fix.** Use a branch and a review, even when it is urgent.
7. **Check.** Test on a phone and a computer.
8. **Record.** Note the time, cause, fix and prevention.

If personal or donor information may be exposed, involve the board immediately. There may be legal duties to notify people.

## 10. Handing over to a new webmaster

- [ ] Add the new person to each service, then remove the old one
- [ ] Transfer ownership of any account in a personal name
- [ ] Walk through one real change from start to finish
- [ ] Practice one rollback
- [ ] Review open defects and planned work
- [ ] Update the private contact table
