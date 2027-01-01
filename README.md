# Bountiful STEM Educational Foundation website

Static website for [bountifulstem.org](https://bountifulstem.org), built with [Eleventy](https://www.11ty.dev/) and hosted on GitHub Pages. It replaces the previous WordPress site.

Every push to `main` builds the site and publishes it automatically (see `.github/workflows/deploy.yml`).

## Documentation

Guides for the board, webmaster, blogger, marketing team and developers are in [`docs/`](docs/README.md), with the requirements, wireframes, diagrams, testing matrix, and setup, support and Cloudflare guides.

## Editing content

Most content is plain Markdown. You can edit files directly on github.com and the site republishes within a minute or two.

| What | Where |
| --- | --- |
| News stories | `src/news/*.md` |
| Program pages (Ghana, Mozambique, Utah programs) | `src/programs/*.md` |
| Leadership bios | `src/leadership/*.md` (`order` sets position on the Leadership page) |
| Events | `src/event/*.md` |
| Legal pages | `src/legal/*.md` |
| Navigation, contact info, social links, partners, Resource Center documents | `src/_data/site.json` |
| Curriculum, research and publications (RoboPath included) | `src/research/*.md` |
| Photo gallery | `src/_data/gallery.json` |
| Humanitarian Expeditions page | `src/humanitarian-expeditions.njk` |
| Old URLs that redirect to new ones | `src/_data/redirects.json` |
| Designed pages (home, about, partners, etc.) | `src/*.njk` |
| Styles | `src/assets/css/site.css` |
| Images | `src/images/` |

### Add a news story

Create `src/news/my-story-slug.md`:

```markdown
---
title: "Headline of the story"
date: "2027-01-15"
permalink: "/my-story-slug/"
image: "/images/2027/01/cover-photo.jpg"
excerpt: "One or two sentences shown on the News & Stories cards."
---

Story text in Markdown. Put photos in `src/images/2027/01/` and reference them:

![What the first photo shows](/images/2027/01/photo-1.jpg)

![What the second photo shows](/images/2027/01/photo-2.jpg)
```

Two or more photos in a row, with an empty line between them, are shown as a grid. Keep photos under ~500 KB (1600–1920 px wide is plenty).

### Add an event

Create `src/event/my-event.md` with `title`, `start`/`end` (`"2027-03-01 09:00:00"`), optional `venue`, `country`, `image`, and `permalink: "/event/my-event/"`. Events after today appear under "Upcoming events".

## Forms and donations

- **Donations** use the existing Donorbox campaign embed (`site.donorbox`).
- **Contact / partnership forms** post to [FormSubmit](https://formsubmit.co/), which emails submissions to `info@bountifulstem.org`. The first submission sends a one-time activation email to that inbox: click the link in it to start receiving messages. To use another service (Formspree, Web3Forms, etc.), change `formAction` in `src/_data/site.json`.

## Run locally

Requires Node.js 22 or newer.

```sh
npm install
npm start        # preview at http://localhost:8080 with live reload
npm run build    # output in _site/
```

## Side-by-side preview (temporary)

While the review changes are being checked, the deploy publishes two versions:

- **Site root**: the site exactly as first migrated from WordPress, built from the git tag `original`.
- **`/new/`**: the current code on `main`, with the review fixes applied.

To compare what changed, see [`original...main`](https://github.com/BountifulStem/bountifulstem/compare/original...main). To publish the improved version at the root, remove the "Build original version" step in `.github/workflows/deploy.yml` and build `main` to `_site` with the prefix `base_path + "/"`.

## Hosting and domain

The recommended route for `bountifulstem.org` is Cloudflare. See the [deployment guide](docs/07-cloudflare-deployment-guide.md). The steps below are the GitHub Pages alternative. Use one or the other, not both.

1. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. The site is first published at `https://<owner>.github.io/BountifulStem/`. Links work there automatically: the workflow sets the path prefix from the Pages configuration.
3. To move `bountifulstem.org` off WordPress:
   - **Settings → Pages → Custom domain**: enter `bountifulstem.org` and save.
   - At the DNS provider (currently Microsoft 365; leave the email records untouched), point the apex domain to GitHub Pages with `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and `AAAA` records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`). Add a `CNAME` record for `www` pointing to `<owner>.github.io`.
   - Once DNS has propagated, tick **Enforce HTTPS**, then re-run the deploy workflow so links drop the `/BountifulStem/` prefix.
4. Keep the WordPress hosting until the new site is confirmed working on the domain, and keep a WordPress backup.
