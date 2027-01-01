# Training guide: Future developers

Version 1.1, 2027-01-01. For developers who know HTML, CSS, JavaScript and Git.

**After this guide you can:** run the project, find your way around, add pages and features in the existing style, and release safely.

## Start here

1. Follow the [setup guide](../06-setup-guide.md), Part 3. Use Node.js 22.19 or newer.
2. Look at the [C4 diagrams](../03-c4-diagrams.md).
3. Read `eleventy.config.js`. It holds almost all the build logic.
4. Read `src/assets/js/site.js`. It is the only script the site ships.

## The project in brief

| Topic | Fact |
|--------------|----------------------------------------------------------------------------|
| Generator | Eleventy 3, ES modules, Nunjucks templates and Markdown |
| Styles | One hand-written CSS file, no framework or preprocessor |
| Script | One small file, no framework or bundler |
| Photos | `eleventy-img` transform: WebP plus the original format, widths 400, 640, 800, 1200 and 1920 |
| Fonts | Inter and Roboto Slab, served from the site |
| Output | 69 HTML files in `_site/`, about 40 MB, mostly resized photos |
| Tests | No automated tests in the repository. The testing matrix records checks |
| Backend | None |

## Structure

```text
eleventy.config.js        Plugins, collections, filters, photo grid
cloudflare.config.ts      Settings for the planned Cloudflare hosting
src/
  *.njk                   Designed pages
  cloudflare-*.njk        Redirects and security headers, used only by Cloudflare
  _data/site.json         Menu, contacts, services, partners, documents
  _data/gallery.json      Photo gallery groups and photos
  _data/researchKinds.json  Groups on the research page
  _data/redirects.json    Old address to new address
  _data/build.js          Build-time values such as the year
  _includes/layouts/      base, page, post, program, event, bio, research
  _includes/partials/     Header, footer, hero, cards, forms
  news|programs|event|leadership|legal|research/*.md
  assets/css|js|fonts
  images/YYYY/MM/
```

Each content folder except `legal` has a `*.11tydata` file that sets its layout. Legal files set their own.

## How a page is built

1. Eleventy reads front matter and global data.
2. Markdown runs through Nunjucks first, so `{{ }}` and `{% %}` are active in content files. Escape them if you need to show them.
3. The layout wraps the content. `base.njk` adds the head, header and footer.
4. The image transform replaces each `<img>` with `<picture>`, `srcset`, `width` and `height`.
5. `photo-grids` wraps two or more neighboring image-only paragraphs in `.photo-grid`.
6. `HtmlBasePlugin` adds `PATH_PREFIX` to absolute links.

### Collections and filters

| Name | Use |
|---------------------------------|---------------------------------------------------------|
| `collections.news` | Newest first |
| `collections.programs` | All programs |
| `collections.leadership` | By `order` |
| `collections.events` | Latest start first |
| `collections.research`, `ofKind`, `withPdf` | Research items, newest year first. The collection stops the build on a wrong `kind` or a missing field |
| `headingOrder` | Raises `###` headings one level when an article has no `##`, so no level is skipped |
| `readableDate`, `isoDate`, `eventTime` | Dates. Times are treated as UTC only to stop them shifting. They display as written |
| `isUpcoming` | Compares the event **start** with the build time |
| `navActive`, `head`, `youtubeId`, `readingTime` | Menu state, first items, video ID, minutes to read |

## Common tasks

### Add a designed page

```html
---
layout: base.njk
title: Page Name
permalink: /page-name/
description: One sentence for search results.
---
{% set heroEyebrow = "Section" %}
{% set heroTitle = "Page heading" %}
{% set heroText = "Short introduction." %}
{% include "partials/page-hero.njk" %}

<section class="section">
  <div class="container">
    <h2>Heading</h2>
    <p>Text.</p>
  </div>
</section>
```

The hero partial prints the only `h1`. Add the page to `site.json` if it belongs in the menu.

### Add a content type

1. Create a folder in `src/` and a `folder.11tydata.json` with its layout.
2. Create the layout in `_includes/layouts/`, extending `base.njk` through front matter.
3. Add a collection in `eleventy.config.js`.
4. Add a list page, and update the guides.

### Work with photos

- Use absolute paths such as `/images/2027/01/a.jpg`. `failOnError` stops the build when a photo is missing.
- Set `sizes` on images that are not about half the screen on a computer. Give the true width, such as `(min-width: 761px) 33vw, 50vw` for a grid with two columns on phones.
- The `phone-photo-sizes` step in `eleventy.config.js` then asks for smaller files on very sharp phone screens. You do not need to adjust for that yourself.
- `sizes` also sets the displayed width of an image whose CSS width is `auto`, such as a partner logo. Compare before and after when you change it.
- Use `eleventy:widths` for fixed small images, as the header logo does.
- Main hero photo: `loading="eager"` and `fetchpriority="high"`. Leave other photos lazy.

### Work with the gallery and partners

- `photo-gallery.njk` loops over `gallery.json`. Each photo is a link to the original file, so it works without JavaScript.
- `site.js` adds one `<dialog>` to the page and opens photos in it. It uses the browser's own focus handling, Escape key and top layer. Arrow keys and the buttons move within one group.
- Descriptions are written to the page with `textContent`, never `innerHTML`.
- `partner-logos.njk` shows an `<img>` when a partner has `logo`, and `.logo-name` text when it does not. `showName` shows both, and leaves the image description empty so the name is not read twice.
- To add a social network, add it under `socials` and create `partials/icon-NAME.njk`. Use `currentColor` so hover colors work.

### Change styles

Use the existing variables at the top of `site.css`. Do not add near-duplicate colors.

| Variable | Value | Use |
|--------------------------------------|------------------------------|----------------------|
| `--navy`, `--navy-2` | `#0d2a47`, `#12385e` | Dark areas, headings |
| `--blue`, `--blue-dark` | `#1e73be`, `#155a96` | Links, buttons |
| `--orange`, `--orange-dark` | `#af3b07`, `#8e2f04` | Donate |
| `--sun` | `#f2b53a` | Highlights |
| `--container`, `--gutter`, `--header-h` | 1200px, 16 to 32px, 80px | Layout |

The full menu appears at 1201 pixels. The header is tight there, and the Donate button once overflowed. Recheck 1200, 1201, 1280 and 1440 after header changes.

### Change the script

- Keep it small, with no dependencies unless there is a strong reason.
- Read the page state from ARIA attributes, as the menu does.
- Content, forms and the menu must work without JavaScript. `no-js.css` shows the phone menu in full when scripts are off.
- `_next` in forms is rewritten in the browser so that visitors return to the address they came from.

### Links and prefixes

- Write internal links as absolute paths with a last slash: `/donate/`. The plugin adds the prefix.
- It does not change URLs inside JavaScript or CSS. In CSS, use relative URLs, as the fonts do.
- Test a prefix with:

  ```bash
  PATH_PREFIX=/BountifulStem/new/ npm run build
  ```

- Canonical and share addresses always use `site.url`.

## Quality rules

### Accessibility

- [ ] One `h1`, and headings in order
- [ ] Every control works by keyboard and shows focus
- [ ] Text contrast is at least 4.5 to 1
- [ ] Inputs have labels
- [ ] Photos have useful `alt` text, or `alt=""` if decorative
- [ ] The visible words of a link are part of its spoken name
- [ ] `prefers-reduced-motion` is respected

### Performance

- [ ] Less than 500 KB of our own files for each page on a phone. Home (765 KB) and Photo Gallery (738 KB) are above this (DEF-15)
- [ ] No new font files or libraries without a reason
- [ ] Outside embeds load late or after a click

### Security and privacy

- [ ] No secrets, donor data or private details. The repository is public
- [ ] Links that open a new tab use `rel="noopener"`
- [ ] A new outside service needs board approval and a policy update
- [ ] You have read the [security architecture](../09-security-architecture.md)

## Check a change

1. `npm run build` ends without an error. Read the whole message, not only the last line. GitHub repeats the build on each pull request with `.github/workflows/check.yml`. Compare the page count with `main`.
2. Check 320, 390, 768, 1024, 1201 and 1440 pixels.
3. Try the page with the keyboard only.
4. Run axe DevTools or Lighthouse in the browser.
5. Update the tests and defects in the [testing matrix](../05-testing-matrix.xlsx).

Count the pages with:

```bash
find _site -name '*.html' | wc -l
```

## Working with Git

- Branch from `main`. Use short names such as `fix-phone-menu`.
- Keep one topic in each pull request. Explain why, and how you tested. Add screenshots for visual changes.
- Do not mix package updates with design changes.
- Never force push to `main`. Do not move or delete the `original` tag while the current workflow uses it.
- **Merging publishes.** There is no separate staging site. After a Cloudflare move, each branch can have a preview address.

## Known traps

| Trap | Explanation |
|------------------------------------|------------------------------------------------------|
| Upcoming events go stale | `isUpcoming` runs at build time. Rebuild after an event, or schedule a build |
| Future-dated stories publish at once | There is no draft or schedule feature |
| README and older notes may mention Node 18 | The photo tool needs 22 or newer |
| Photo grid does not appear | Photos need an empty line between them |
| Two versions are published | The workflow also builds the `original` tag, with its own packages |
| `/Authors.html` | It breaks the usual address style and is not in the menu |
| Region pages list programs by hand | Adding a program file does not update `/africa/` or `/united-states/` |
| Header logo name | The link is named by its visible words. Do not add an `aria-label` to it |
| Sitemap | New pages are added automatically. To leave one out, set `eleventyExcludeFromCollections: true` in that page |
| Shared form | `formTitle`, `formSubject`, `formPrompt` and `formNote` change its wording. Set them just before the include |

## Suggested improvements, in order

1. Add an automated link and accessibility check to the pull request check.
2. Schedule a regular rebuild for events.
3. Consider an editing screen if editors find GitHub difficult. It adds a login system to maintain.

## First week plan

| Day | Aim |
|--------|----------------------------------------------------------------------------------|
| 1 | Run the site. Read the config, script and base layout |
| 2 | Trace one story from Markdown to HTML |
| 3 | Fix DEF-06 on a branch and open a pull request |
| 4 | Read the support and Cloudflare guides. Read a real Actions run |
| 5 | Pick an improvement and agree the approach with the webmaster |

## Reference

- [Eleventy documentation](https://www.11ty.dev/docs/)
- [Eleventy Image](https://www.11ty.dev/docs/plugins/image/)
- [WCAG 2.1 quick reference](https://www.w3.org/WAI/WCAG21/quickref/?versions=2.1)
- [MDN Web Docs](https://developer.mozilla.org/)
