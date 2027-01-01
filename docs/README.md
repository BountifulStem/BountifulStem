# Bountiful STEM website documentation

Version 1.1, 2027-01-01. Start with the guide for your role.

| If you are | Read first | Then |
|-----------------------------|---------------------|----------------------------------------|
| Board member | [Board guide](training/board-guide.md) | [Requirements](01-website-requirements.md) |
| Webmaster | [Setup guide](06-setup-guide.md) | [Webmaster guide](training/webmaster-guide.md), [Support guide](08-deployment-and-support-guide.md) |
| Blogger | [Blogger guide](training/blogger-guide.md) | |
| Marketing or social media | [Marketing guide](training/marketing-social-media-guide.md) | [Blogger guide](training/blogger-guide.md) |
| Developer | [Setup guide](06-setup-guide.md) | [Developer guide](training/developer-guide.md), [C4 diagrams](03-c4-diagrams.md), [Security architecture](09-security-architecture.md) |
| Moving the site to Cloudflare | [Cloudflare guide](07-cloudflare-deployment-guide.md) | "Cloudflare move" sheet in the [testing matrix](05-testing-matrix.xlsx) |

## All documents

| Document | Purpose | Word copy |
|-----------------------------------|----------------------------------------------|---------|
| [01 Website requirements](01-website-requirements.md) | What the site must do, and decisions needed | [Word](word/01-website-requirements.docx) |
| [02 Wireframes](02-wireframes.md) | Page layouts for computers and phones | [Word](word/02-wireframes.docx) |
| [03 C4 diagrams](03-c4-diagrams.md) | How the parts fit together | [Word](word/03-c4-diagrams.docx) |
| [04 User flows](04-user-flows.md) | Steps people take to finish a task | [Word](word/04-user-flows.docx) |
| [05 Testing matrix](05-testing-matrix.xlsx) | Tests, results, page list and defects | Excel |
| [06 Setup guide](06-setup-guide.md) | Accounts, tools and running the site | [Word](word/06-setup-guide.docx) |
| [07 Cloudflare deployment guide](07-cloudflare-deployment-guide.md) | Moving hosting and the domain | [Word](word/07-cloudflare-deployment-guide.docx) |
| [08 Deployment and support guide](08-deployment-and-support-guide.md) | Publishing, care, problems and recovery | [Word](word/08-deployment-and-support-guide.docx) |
| [09 Security architecture](09-security-architecture.md) | What is protected, how, and what to improve | [Word](word/09-security-architecture.docx) |
| [Webmaster guide](training/webmaster-guide.md) | Training | [Word](word/webmaster-guide.docx) |
| [Developer guide](training/developer-guide.md) | Training | [Word](word/developer-guide.docx) |
| [Board guide](training/board-guide.md) | Training | [Word](word/board-guide.docx) |
| [Marketing and social media guide](training/marketing-social-media-guide.md) | Training | [Word](word/marketing-social-media-guide.docx) |
| [Blogger guide](training/blogger-guide.md) | Training | [Word](word/blogger-guide.docx) |

Editable diagram files are in [images/diagrams](images/diagrams), and the Cloudflare settings are in `cloudflare.config.ts` in the top folder.

## What changed in version 1.1

- LinkedIn added to the footer, and to the leaders whose profiles are known.
- The repository is prepared for Cloudflare. Nothing has been deployed there.
- New Photo Gallery page, with 39 photos already published on the site.
- New Curriculum & Assessment Research page, which now holds RoboPath. Each publication gets its own page and citation.
- More partners on Home and Partners. Four new logos came from the partners' own websites. Three partners show by name until a logo is supplied.
- GitHub now builds the site for every pull request, so a mistake that stops the build shows before the merge.
- New security architecture document, five new user flows, and wireframes for the gallery, expeditions and research pages.
- Testing matrix: more tests, a Security sheet, and updated problem list. The page weight result in version 1.0 was too low and is corrected.

## Keeping this up to date

- The Markdown files (`.md`) are the master copies. Word copies do not update by themselves. After changing a guide, make a new Word copy with [Pandoc](https://pandoc.org), or delete the old one.
- Update the guide in the same pull request as the change it describes.
- This folder is not part of the public website, but the repository is public. Keep names, phone numbers, passwords and account details out of it.
- Items marked "proposed" or "to be named" need a decision from the foundation.
