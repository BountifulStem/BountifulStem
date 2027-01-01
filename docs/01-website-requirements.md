# Website requirements

Version 1.1, 2027-01-01. For the board, the webmaster and developers.

This document says what the Bountiful STEM Educational Foundation website must do and how to tell that it does. It was written by studying the site as it is today, not from a signed-off brief. Rows marked **Existing** describe how the site already works. Rows marked **New** were added in version 1.1. Rows marked **Proposed** need a decision from the board or webmaster.

## 1. Purpose

The website should help people:

- understand what the foundation does and where it works
- trust the foundation, through its leadership, governance and documents
- donate
- offer a partnership or ask a question
- follow news, events and competitions

## 2. Who uses it

| Group | What they need | Main pages |
|-------------------|-----------------------------------------|------------------------------|
| Donors | See the effect of a gift, then give safely | Home, Photo Gallery, Donate, Governance |
| Partners and sponsors | Check credibility and send a proposal | Partners, About Us, Resource Center |
| Schools, teachers and families | Learn about programs and contact the team | Program pages, Events, Contact |
| People who want to join a trip | Learn what is planned and register interest | Humanitarian Expeditions |
| Students | Learn about competitions and events, and use RoboPath | Competitions, Events, Curriculum & Assessment Research |
| Teachers and researchers | Find curriculum, reports and research, and take part | Curriculum & Assessment Research |
| Board | Confirm content is accurate and accounts are safe | All pages, documentation |
| Webmaster, blogger, marketing | Publish and correct content easily | GitHub, News, Events |
| Developers | Change the design or features safely | Source repository, documentation |

## 3. Scope

**Included:** public information pages, stories, events, leadership biographies, photo gallery, planned expeditions, curriculum and research library, partners, policies, donation form, contact and partnership forms, document viewer, old address redirects, and publishing from GitHub.

**Not included today:** user accounts, online shop, newsletter sign-up, comments, site search, event ticketing, other languages, and a content editing screen like WordPress. Each would be a separate project.

## 4. What the site must do

Priority: **Must** is needed for the site to do its job. **Should** is important. **Could** is useful if time allows.

| ID | Requirement | How we know it is met | Priority | Source |
|----|-------------------------------------|-------------------------------------|------|-------|
| FR-01 | **Navigation.** Every page has the same header with the logo, main menu, Contact and Donate. | Header present on all pages. All menu links open. | Must | Existing |
| FR-02 | **Navigation.** The menu works with a mouse, touch and keyboard, and collapses to a Menu button at 1200 px and narrower. | Submenus open and close. Escape closes them. Donate is reachable on a phone. | Must | Existing |
| FR-03 | **Navigation.** Every page has a footer with contact details, main links, policies and social links, including LinkedIn. | Footer present. Links open. Five social icons show. | Must | Existing |
| FR-04 | **Home.** The home page presents the mission, program regions, impact, donation form, video and newest stories. | All sections show. Newest three stories appear automatically. | Must | Existing |
| FR-05 | **About.** About pages cover the foundation, partners, leadership and governance. | Pages open. Leadership shows each person in the set order. | Must | Existing |
| FR-06 | **Programs.** Each program has its own page with region, photo, text, a support box and links to other programs. | Six program pages open from the menu or region pages. | Must | Existing |
| FR-07 | **News.** Stories are listed newest first, nine to a page, with a page for each story. | Order and page count correct. Newer and older links work. | Must | Existing |
| FR-08 | **Events.** Events are split into upcoming and past, each with a page showing date, time and venue. | A future event shows as upcoming after a build. A past one shows as past. | Must | Existing |
| FR-09 | **Donations.** Visitors can donate through the Donorbox form on the Donate and Home pages. | Form loads. A test gift gives a confirmation and a receipt. | Must | Existing |
| FR-10 | **Forms.** Visitors can send a general message or a partnership proposal. | Required fields are checked. The email reaches info@bountifulstem.org. A thank-you message shows. | Must | Existing |
| FR-11 | **Resources.** The Resource Center lists official documents and program reports, stored as PDFs in Google Drive. | Every document opens for someone who is not signed in to Google. | Should | Existing |
| FR-12 | **Media.** Videos load only after the visitor presses play. | No YouTube request before the click. | Should | Existing |
| FR-13 | **Old addresses.** Known addresses from the WordPress site lead to the matching new page. | All 16 listed redirects reach a working page. | Must | Existing |
| FR-14 | **Errors.** A wrong address shows a helpful page with a 404 status. | Page shown with status 404 and a way back. | Must | Existing |
| FR-15 | **Policies.** Cookie, donation and terms pages are published and linked from every page. | Three pages open from the footer. | Must | Existing |
| FR-16 | **Content editing.** A trained non-developer can add a story, photo or event without changing code. | A new content file builds into a correct page and appears in lists. | Must | Existing |
| FR-17 | **Publishing.** An approved change to main is built and published automatically. A failed build leaves the current site in place. | Publish run succeeds. A broken file stops the build. | Must | Existing |
| FR-18 | **Search.** The site gives search engines a sitemap and a robots file. | /sitemap.xml and /robots.txt return the right content. | Should | New |
| FR-19 | **Measurement.** The foundation can see visits and popular pages with a privacy-respecting tool. | Reports show visits. The cookie policy matches the tool used. | Could | Proposed |
| FR-20 | **Photo gallery.** Visitors can browse approved photos in groups and open each one larger. A trained non-developer can add a photo without changing code. | Gallery opens from the menu and footer. The viewer works by mouse, touch and keyboard. Photos still open without JavaScript. | Should | New |
| FR-21 | **Partners.** Partners are shown by official logo, or by name until an approved logo is supplied. | Every partner in site.json shows on Home and Partners. No logo is cropped. | Should | New |
| FR-22 | **Expeditions.** A page explains the planned humanitarian expeditions to Ghana, Liberia and Mozambique, including mental health and nutrition, and lets people register interest. It says plainly that the program is in planning. | Page opens from the Programs menu and the Africa page. The form sends. No date, price, partner or result appears until the board confirms it. | Should | New |
| FR-23 | **Research.** One page holds RoboPath, curriculum, assessment research, studies and publications, now and in future. A trained non-developer can add an item without changing code. | Page opens from the Resources menu, Home and the footer. RoboPath opens. A new file appears in the right group. Each publication has its own page with a suggested citation. Empty groups say so plainly. | Should | New |

## 5. Quality requirements

| ID | Requirement | How we know it is met | Priority | Source |
|----|---------------------------------|---------------------------------|------|-------------|
| NFR-01 | **Accessibility.** Pages meet WCAG 2.1 level AA. | No automated failures. Keyboard and screen reader checks pass. | Must | Proposed target |
| NFR-02 | **Responsive design.** Pages work from 320 px phones to wide screens with no sideways scrolling. | No sideways scroll at the six test widths. | Must | Existing |
| NFR-03 | **Browsers.** The site works in current Chrome, Edge, Safari and Firefox, on computers and phones. | Core journeys pass in each browser. | Must | Proposed target |
| NFR-04 | **Performance.** Pages load quickly on a phone. Each page sends less than 500 KB of the site’s own files on a phone. | Measured page weight below 500 KB. Core Web Vitals rated good on the live site. | Should | Proposed target |
| NFR-05 | **Security.** The site uses HTTPS only, holds no passwords or keys, and sends basic security headers. | HTTP moves to HTTPS. No secrets in the repository. Headers present. | Must | HTTPS existing. Headers proposed |
| NFR-06 | **Privacy.** The site stores no visitor data. Donations and messages are handled by the named outside services. | No cookies set by the site itself. Policies name the services. | Must | Existing |
| NFR-07 | **Maintainability.** The site builds from the repository with documented commands and pinned package versions. | npm ci and npm run build succeed on a clean copy. | Must | Existing |
| NFR-08 | **Recovery.** A faulty release can be undone from Git history or the host. | A practice rollback restores the earlier version. | Must | Proposed target |
| NFR-09 | **Hosting.** The site can be served by Cloudflare at bountifulstem.org without breaking email. | Site works on the domain. Mail sends and arrives after the DNS move. | Should | Proposed |
| NFR-10 | **Change control.** Nobody can publish to main without a review, and GitHub warns about risky packages and leaked keys. | main is protected. Dependabot alerts and secret scanning are on. | Should | Proposed |

## 6. Content rules

| ID | Requirement | How we know it is met | Priority | Source |
|----|------------------------------------|----------------------------------|------|----------|
| CR-01 | **Content accuracy.** Facts, figures and claims come from an approved source and state their place and period. | Each new figure has a named source in the review. | Must | Proposed rule |
| CR-02 | **Photo consent.** Photos of children are used only with recorded permission, and names are not paired with a child’s photo without it. | Permission confirmed in each review. | Must | Proposed rule |
| CR-03 | **Photo descriptions.** Photos that carry meaning have a short text description that matches the photo. | Every content photo has suitable alternative text. | Must | Proposed rule |
| CR-04 | **Partner permission.** A partner name or logo is used only with that partner’s agreement and its own logo rules. | Agreement recorded for each partner. | Must | Proposed rule |

## 7. Outside services the site depends on

| Service | Used for | If it stops working |
|---------------------|--------------------------|-------------------------------------------|
| GitHub | Source files, history, and publishing today | The live site stays up. New changes cannot be published |
| GitHub Pages, or Cloudflare if approved | Serving the site | The site is unavailable |
| Donorbox | Donations | The donation form does not load. The rest of the site works |
| FormSubmit | Contact and partnership forms | Messages are not delivered. Visitors can still email or call |
| Google Drive | Public documents and reports | Documents do not show |
| RoboPath | Learning platform linked from Curriculum & Assessment Research | The link does not open. The site is not affected |
| YouTube | Video | The video does not play |
| Facebook, Instagram, X, YouTube and LinkedIn | Social links in the footer | The link does not open. The site is not affected |
| Domain and DNS provider | bountifulstem.org and its email | The domain and email can both stop |

## 8. Limits and assumptions

- The site is made of finished files. It has no database and no server program.
- Published source files are public, because the GitHub repository is public. Never store private information there.
- The site does not process payments or store card details. Donorbox does.
- Stories appear when the site is built. A future date on a story does **not** hold it back.
- Events move from upcoming to past only when the site is built again.

## 9. Decisions needed from the board

| No. | Decision | Why it matters |
|----|-------------------------------------------|-------------------------------------------|
| 1 | Approve the version under `/new/` as the main site | The main address still shows the first copy from WordPress |
| 2 | Move hosting to Cloudflare, or stay on GitHub Pages | Affects the domain and email settings |
| 3 | Name a webmaster and a backup person | Someone must own publishing and problems |
| 4 | Decide who approves facts and photos of children | Protects children and the foundation's reputation |
| 5 | Choose an analytics tool, or decide to have none | The site records no visits today |
| 6 | Approve the accessibility target, WCAG 2.1 AA | Sets the standard for future work |
| 7 | Confirm permission for the 39 photos in the gallery | The photos were already on the site, but the gallery makes them easier to find |
| 8 | Confirm each partner agrees to its name and logo being shown | Partners decide how their names and logos are used |
| 9 | Approve the security steps in [document 09](09-security-architecture.md) | One person can publish without a review today |
| 10 | Approve the Humanitarian Expeditions page, including its standards and its wording on Liberia | The page makes public commitments on child safety, health and money |
| 11 | Ask a qualified health professional to check the mental health and nutrition wording | Poor advice could cause harm |
| 12 | Approve the Curriculum & Assessment Research page, including its six research standards | The page makes public commitments on student privacy, fairness and honesty |

## 10. Known gaps

These problems are open. DEF-02, 03, 04, 09, 10 and 11 were fixed on 2026-12-31, and DEF-01, 05, 06, 07, 08, 18, 20, 21 and 23 on 2027-01-01. Details are on the Defects sheet of the [testing matrix](05-testing-matrix.xlsx).

| ID | Severity | Problem | Suggested fix |
|-----|-------|---------------------------------------|---------------------------------------|
| DEF-12 | Low | The Dreamers Wish logo is cropped, and the Goethe-Institut logo appears to be. | Supply full logo files. |
| DEF-13 | Medium | The main address still shows the first WordPress copy. The approved version is under /new/. | Approve the new version, then publish it at the main address. |
| DEF-14 | Low | A page at /Authors.html is published but no page links to it. | Decide whether to keep, link or remove it. |
| DEF-15 | Low | 2 of 46 pages send more than 500 KB on a sharp phone screen: Home 765 KB and Photo Gallery 738 KB. Before the 2027-01-01 photo fix it was 9 pages, and Home sent 1,563 KB. | Accept these two photo-heavy pages, or show fewer photos on them. |
| DEF-16 | Medium | Anyone with Write access can publish straight to main. Dependabot security updates and secret scanning are off. | Follow Part 5 of the setup guide, then turn on both alerts under Settings, Advanced Security. |
| DEF-17 | Low | VEX Robotics, Ghana Ministry of Education and Utah Valley Refugees show as a name, because no official logo file was available. | Get each logo and its permission from the partner, then add it. |
| DEF-19 | Medium | The expeditions page says Liberia would be a new country. Seth Ogoe Ayim’s biography says they lead international projects in Ghana and Liberia. | Ask the executive director which is right, then correct the other page. |
| DEF-22 | Low | Citations on publication pages use bountifulstem.org addresses. They will not open until the new site is on that domain. | Move the domain before sharing citations, or share the temporary address for now. |

## 11. Sign-off

| Role | Name | Decision | Date |
|----------------------------------------|--------------|----------------------|--------------|
| Board representative | | | |
| Webmaster | | | |
