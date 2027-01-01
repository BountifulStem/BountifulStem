# C4 architecture diagrams

Version 1.1, 2027-01-01. For developers, the webmaster and anyone reviewing the technology.

C4 is a way to draw a system at several zoom levels: the whole system, its main parts, then the pieces inside one part. Each diagram is saved as a PNG for viewing and an SVG that can be edited in drawing tools, in [images/diagrams](images/diagrams).

**Colors:** dark blue is a person. Blue is part of this website. Pale blue is a file or small component. Gray is an outside service.

## Level 1: System context

Who uses the website, and which outside services it relies on.

![System context: visitors, content team and board around the website, GitHub, Donorbox, FormSubmit, email, Google Drive, YouTube and RoboPath](images/diagrams/c4-1-context.png)

- The site has no database. Payments, messages, documents and video are handled by outside services.
- RoboPath is a separate learning platform with its own sign-in. This website only links to it.
- GitHub holds the source and its full history, and publishes the site today.

## Level 2: Containers

The main working parts. In C4, a container is something that runs or stores data. It does not mean Docker.

![Containers: web pages, page script, web host, build job and source repository](images/diagrams/c4-2-container.png)

| Part | Job | Where |
|-------------------|------------------------------------------|-----------------------------|
| Source repository | Content, templates, settings and photos | GitHub |
| Build and publish job | Turns source files into finished pages | GitHub Actions |
| Web host | Sends finished files to visitors | GitHub Pages. Cloudflare is proposed |
| Web pages | What visitors see | Visitor's browser |
| Page script | Menus, photo viewer, video and thank-you message | Visitor's browser |

## Level 3: Components

What happens inside a build.

![Components: source files flow through Eleventy, the image plugin and transforms into the finished site](images/diagrams/c4-3-component.png)

| Component | File | What to know |
|----------------|-----------------------------|--------------------------------------------|
| Build settings | `eleventy.config.js` | Collections, date filters, photo sizes and photo grids |
| Content | `src/news`, `programs`, `event`, `leadership`, `legal`, `research` | One Markdown file per page |
| Designed pages | `src/*.njk` | Home, About Us, Donate and similar pages |
| Site settings | `src/_data/site.json` | Menu, contacts, social links, partners and documents |
| Photo gallery | `src/_data/gallery.json`, `src/photo-gallery.njk` | Groups, photos and descriptions. The viewer is in `site.js` |
| Partners | `_includes/partials/partner-logos.njk` | Shows a logo, or the name when there is no logo |
| Expeditions | `src/humanitarian-expeditions.njk` | Planned trips. Uses the shared form with its own question and email subject |
| Curriculum and research | `src/curriculum-assessment-research.njk`, `src/research/*.md`, `src/_data/researchKinds.json` | One file for each item. The groups and their wording are in the last file |
| Redirects | `src/_data/redirects.json` | Old WordPress addresses |
| Search engine files | `src/sitemap.njk`, `src/robots.njk` | The sitemap lists new pages by itself |
| Layouts and partials | `src/_includes` | Shared page shapes and parts |

There is no level 4 (code) diagram. The code is small enough to read directly.

## Deployment today: GitHub Pages

![Today a push to main starts GitHub Actions, which publishes the original version at the root and the current version under /new/](images/diagrams/c4-4a-deployment-today.png)

Two versions are published. The main address shows the first copy from WordPress. The current version is under `/new/`.

## Deployment proposed: Cloudflare

![Proposed: branches get preview addresses and main is built and served by a Cloudflare Worker at bountifulstem.org](images/diagrams/c4-4b-deployment-cloudflare.png)

Only the approved version is published. Every working branch can get its own preview address. The steps are in the [Cloudflare deployment guide](07-cloudflare-deployment-guide.md). Nothing has been set up on Cloudflare yet.

## Security view

![Trust zones: people, the public website, GitHub and outside services, with the controls between them](images/diagrams/c4-5-security.png)

The [security architecture](09-security-architecture.md) explains each zone and control.

## Main technical choices

| Choice | Reason | Trade-off |
|---------------------------|----------------------------|-----------------------------------|
| Static site with Eleventy | Fast, cheap to host, few security risks | Editing happens in files, not in a WordPress-style screen |
| Outside services for payments and forms | No sensitive data on the site | The foundation depends on those services |
| Content in Markdown files | Every change has an author, date and undo | Editors need short training |
| Fonts and photos served from the site | Faster and more private | Photos add to the repository size |
