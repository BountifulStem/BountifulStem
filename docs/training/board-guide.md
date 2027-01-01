# Training guide: Board

Version 1.1, 2027-01-01. No technical knowledge needed. Reading time is about 15 minutes.

**After this training you can:** decide what is published, protect the foundation's accounts, read a website report and know what to do in an urgent situation.

## Where things stand

| Topic | Position on 2027-01-01 |
|-----------------|-------------------------------------------------------------------------|
| Website | Rebuilt from WordPress. The current version is published for review |
| Where to see it | [bountifulstem.github.io/BountifulStem/new/](https://bountifulstem.github.io/BountifulStem/new/) |
| Main domain | bountifulstem.org has not been moved to the new site |
| Hosting | GitHub Pages now. A move to Cloudflare is proposed, not started |
| Testing | 131 tests planned. 77 passed, 4 found a problem and 50 have not been run |
| Not tested | A real donation, real form delivery, and most real phones and browsers |

**New since the last version:** a LinkedIn link, a photo gallery, more partners, a page for expeditions, a page for curriculum and research, and a [security architecture](../09-security-architecture.md) document.

The tests that have not been run need a person, a live account or board approval. They should be finished before the domain is moved.

## Decisions for the board

| No. | Decision | Suggested choice | Reason |
|---|------------------|----------------------------------|----------------------------------|
| 1 | Approve the new version as the main site | Approve after a content review | Visitors to the main review address still see the first copy |
| 2 | Hosting | Move to Cloudflare after testing | Previews of every change, true redirects and quick rollback. Static file requests are free |
| 3 | Named roles | Webmaster, backup, content approver, photo permission owner, urgent contact | Problems need an owner |
| 4 | Test donation | Approve one small gift and a named tester | The donation path has not been tested with real money |
| 5 | Visitor statistics | Decide on a privacy-friendly tool, or none | There are no visit numbers today |
| 6 | Accessibility target | WCAG 2.1 level AA | Helps people with disabilities use the site and sets a clear standard |
| 7 | Require a review before publishing | Turn it on in GitHub | Anyone with Write access can publish alone today |

Two of these need money or legal advice: ask for advice on policy wording and accessibility duties. This guide is not legal advice.

## The board's responsibilities

- **Accuracy.** Claims, figures and financial statements are true and can be supported.
- **Safeguarding.** Children are shown only with permission, and with care.
- **Donor trust.** Gifts are described honestly, and donor records are protected.
- **Ownership.** The foundation owns every account, not one person.
- **Continuity.** At least two people can run each service.

## Accounts the foundation must control

Complete this table and store it privately. Do not write passwords in it. Use a password manager.

| Account | What happens if access is lost | Owner | Backup | Renewal |
|---------------------------|-----------------------------------------|------|-------|--------|
| Domain registrar | The website **and email** can stop | | | |
| DNS and email provider | Email and website can stop | | | |
| GitHub organization | The site cannot be changed | | | |
| Hosting (Cloudflare, if approved) | The site cannot be managed | | | |
| Donorbox | Donations and donor records cannot be managed | | | |
| Google Drive | Public documents may disappear | | | |
| Social media and YouTube | Public voice is lost | | | |

**Most important:** the domain name. Turn on automatic renewal, use a foundation email address and check that the payment card is valid.

## Reviewing a change

You will get a link to a pull request. It lists what will change before it is public.

1. Open the link. You need a GitHub account to comment, but not to read.
2. Read the description.
3. Open **Files changed**. Red is old wording and green is new wording.
4. Ask:
   - Is it true, and is there a source?
   - Is every person shown with permission?
   - Would a donor or partner misunderstand it?
   - Does it promise something we must then deliver?
   - Is any private information shown?
5. Select **Review changes**, write a comment, then choose **Approve** or **Request changes**.

Comments are public. Send private concerns by email.

### What needs board approval (suggested)

| Board approval | Webmaster can approve |
|-------------------------------------------------|-----------------------------------------|
| Legal and donation policies | Spelling and broken links |
| Financial figures and tax status | Ordinary stories with checked facts |
| Leadership names and biographies | Event dates and venues |
| Research and publications | Ordinary curriculum updates |
| New partner names and logos | Photo replacements with permission |
| New services that collect personal data | Package and security updates |
| Hosting, domain and donation service changes | Small layout fixes |

## Content that needs checking now

| Page | Question |
|--------------------------|----------------------------------------------------------------|
| Every page footer | The phone number was corrected. Has someone called it to check? |
| Photo Gallery | Is permission recorded for all 39 photos? |
| Home and Partners | Has each of the 11 partners agreed to its name and logo being shown? |
| Humanitarian Expeditions and Seth Ogoe Ayim's biography | Has the foundation worked in Liberia before? The two pages disagree |
| Humanitarian Expeditions | Does the board agree to the plans, the standards and the wording on Liberia? Has a health professional read it? |
| Every page footer | Is the LinkedIn link the foundation's official page? |
| Our Leadership | Are names, roles and photos current? One person has no biography page |
| Authors | A page at `/Authors.html` is published but not linked. Should it stay? |
| Donation, cookie and terms pages | Do they match how the foundation works today? |
| Curriculum & Assessment Research | Does the board agree to the six research standards? Are the RoboPath and reading pilot details right? |
| Timpanogos report | Do the author and year on the site match the report? |
| Resource Center | Is each document current, and meant to be public? |

## Main risks

| Risk | What it could cause | Protection |
|-------------------------------|-------------------------|-----------------------------------|
| Domain is not renewed | Site and email stop | Automatic renewal, two owners |
| Mail records are missed in a domain move | Email stops | Written record list, second checker, test mail |
| One person holds all access | Nobody can act | Two administrators on each service |
| A photo is used without permission | Harm to a child, loss of trust | Permission record and review |
| An unsupported claim is published | Loss of donor trust, legal risk | Source for each figure |
| A partner objects to its logo | Damaged relationship | Written agreement before publishing |
| An outside service stops | No donations or messages | Regular checks, contact details on every page |
| Private data is put on GitHub | It stays in the history | Training and review |

## A quarterly report to ask for

The webmaster can fill in one page:

| Item | Question |
|-------------------|-----------------------------------------------------------------------|
| Availability | Did the site stop working? For how long, and why? |
| Changes | What was published? |
| Donations | Is the form working? When was it last tested? |
| Messages | Are form messages arriving and being answered? |
| Tests | How many passed, failed and are not run? |
| Defects | Which important problems are open? |
| Access | Who joined or left? Was access updated? |
| Renewals | What renews in the next six months? |
| Content | Which pages were reviewed? |
| Next | What needs a board decision? |

## Urgent situations

| Situation | First action by the board contact |
|-------------------------------------|-----------------------------------------------------|
| Donor or personal data may be exposed | Contact the webmaster and legal adviser at once. Do not discuss it publicly |
| Site is showing harmful content | Ask for an immediate rollback |
| Donations are broken during a campaign | Agree a short public message. Ask marketing to pause posts |
| A child's photo must come down | Ask for removal the same day, and confirm it is done |
| The webmaster cannot be reached | Contact the backup administrator |

## Words you will hear

| Word | Meaning |
|----------------|--------------------------------------------------------------------------|
| Repository | The folder on GitHub that holds the site and its history |
| Pull request | A proposed change that can be reviewed |
| Merge | Accept the change. This publishes it |
| Main | The approved version |
| Build | Turning source files into the finished site |
| Rollback | Going back to an earlier version |
| Domain | The name bountifulstem.org |
| DNS | Settings that connect the domain to the website and email |
| Hosting | The service that sends the site to visitors |

## Next steps for the board

- [ ] Open the current version on a phone and a computer
- [ ] Answer the content questions above
- [ ] Name people for each role
- [ ] Complete the private account table
- [ ] Decide on the test donation
- [ ] Set a date to decide on Cloudflare
