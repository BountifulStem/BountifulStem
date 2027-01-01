# Security architecture

Version 1.1, 2027-01-01. For the board, the webmaster, developers and anyone reviewing risk.

This document shows what the website needs to protect, where sensitive data lives, which protections work today and what should be improved. It describes the site as tested. It is not a certificate or a professional security audit.

## Summary

- The website is made of finished files. There is no sign-in, database or server program to break into.
- The site does not store card details, donor records or messages. Outside services do.
- **The accounts are the main risk:** the domain, GitHub, Donorbox and the mailbox. Whoever controls them controls the site, the money or the data.
- **Two improvements matter most now:** require a review before publishing, and turn on GitHub's security alerts.

## Trust zones

A trust zone is an area with its own rules about who may do what. Data is checked when it moves from one to another.

![Trust zones: people, the public website, GitHub and outside services, with the controls between them](images/diagrams/c4-5-security.png)

| Zone | Who can enter | What it holds |
|----------------|------------------------------|-----------------------------------------|
| Public website | Anyone, to read only | Published pages and photos |
| GitHub | Anyone can read. Named people can change | Source files and full history |
| Outside services | Named account holders | Donations, messages, documents, domain |

## What needs protection

| Item | Where it is | Why it matters | Level |
|-------------------|-----------------|------------------------------------|--------|
| Domain and DNS | Registrar and DNS provider | Controls the website and email | Critical |
| Donations and donor records | Donorbox | Money and personal data | Critical |
| Photos of children | Website and GitHub | Safety and consent | High |
| Messages from the forms | FormSubmit and info@ mailbox | Names, contact details, private matters | High |
| Research data about students | Must stay off the website, GitHub and public Google Drive folders | Privacy of children | High |
| Publishing access | GitHub | Someone could change what the public sees | High |
| Public pages | Web host | Trust in the foundation | Medium |

## Where personal data goes

| Action | Data | Path | Kept by the website? |
|---------------|-----------------|----------------------------------------|--------|
| Donate | Name, email, card | Visitor to Donorbox, inside its own frame | No |
| Send a form | Name, email, phone, message | Visitor to FormSubmit, then the info@ mailbox | No |
| Register interest in an expedition | Name, email, phone, country of interest. The form asks people not to send medical details | Visitor to FormSubmit, then the info@ mailbox | No |
| Open RoboPath | School email and password, typed on the RoboPath site | Visitor to RoboPath, a separate platform with its own privacy page | No |
| Open a document | Technical details such as IP address | Visitor to Google Drive | No |
| Play a video | Technical details, possibly cookies | Visitor to YouTube, only after a click | No |
| Press a social icon | Technical details | Visitor to that network, only after a click | No |
| View the gallery | None beyond a normal page visit | Web host | No |

Outside services have their own privacy terms and may set cookies. The web host may keep ordinary technical logs.

## Protections in place

| Protection | What it does | Checked |
|--------------------------|--------------------------------------------|----------------------|
| Finished files only | Removes the most common ways a site is attacked | Yes |
| No passwords or keys in the site | Nothing useful to steal from public files | Key patterns searched in files and history. None found |
| Few outside services | One outside script, from Donorbox | Yes |
| No insecure resources | Nothing on the pages loads over plain HTTP | Yes |
| Safe new-tab links | Opened sites cannot control our page | Yes |
| Form spam trap | Stops simple spam programs | Present. Not tested against real spam |
| Limited publishing rights | The publish job can read the source and write only to Pages | Yes |
| Fixed package versions | Each build uses the same tools | Yes |
| Every pull request is built before the merge | Finds a mistake that stops the build. It has read-only access and publishes nothing | In a test copy |
| Failed builds do not publish | A mistake cannot take the site down | Yes |
| Full history | Any change can be traced and undone | Yes |

The photo viewer adds no outside code. It shows descriptions as plain text, so text in the gallery file cannot run as a script.

## Gaps and recommended actions

| No. | Gap | Action | Who | Priority |
|---|------------------------------|-------------------------------------|----------|-----|
| 1 | Anyone with Write access can publish alone (DEF-16) | Protect `main`: pull request and one approval. See the [setup guide](06-setup-guide.md), Part 5 | GitHub administrator | High |
| 2 | Dependabot security updates, secret scanning and push protection are off (DEF-16) | In GitHub, open **Settings**, then **Advanced Security**, and turn them on | GitHub administrator | High |
| 3 | Two-factor sign-in has not been confirmed for every account | Each owner confirms it in writing | Board | High |
| 4 | Permission for gallery photos has not been confirmed | Match all 39 photos to a record | Photo permission owner | High |
| 5 | Build tools need regular updates. The last 8 high-severity findings were cleared on 2027-01-01 (DEF-08) | Run `npm audit` every three months, and `npm audit fix` on a branch | Developer | Low |
| 6 | No security headers | They are ready in `cloudflare-files`. GitHub Pages cannot send them | Developer, with the Cloudflare move | Medium |
| 7 | No content security policy | Start in report-only mode after the move | Developer | Low |
| 8 | No written rule for consent and storage of student data in research | Agree one before collecting data. Ask for legal or ethics advice where the law requires it | Board and research lead | High, before any new study |

The tools in number 5 build the site. They are not sent to visitors.

### Starting point for a content security policy

This policy has **not been tested**. Donorbox may need more addresses. Use it in report-only mode first, and check the donation form, video and documents before enforcing it.

```text
Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self' https://donorbox.org; frame-src https://donorbox.org https://drive.google.com https://www.youtube-nocookie.com; form-action 'self' https://formsubmit.co; img-src 'self' data:; style-src 'self' 'unsafe-inline'; base-uri 'self'; frame-ancestors 'self'
```

## Who should have access

Suggested. The board should confirm the people.

| Service | Administrators (at least two) | Everyday users |
|------------------|-----------------------------|------------------------------------|
| Domain and DNS | Board member, webmaster | None |
| GitHub | Webmaster, backup | Blogger and developers, with Write access |
| Cloudflare, if approved | Webmaster, backup | Developer, with limited access |
| Donorbox | Treasurer, board member | People who report on donations |
| info@ mailbox | Two named people | People who reply to messages |
| Google Drive | Two named people | People who edit documents |
| Social accounts, LinkedIn included | Marketing lead, board member | Marketing team |

On LinkedIn, people manage the page from their own profile. Give each person a page role and remove it when they leave. Never share a personal password.

## Main threats

| Threat | How it could happen | Protection | Left to do |
|------------------|-----------------------------|---------------------------|---------------------|
| Domain taken or lost | Stolen password, missed renewal | Two-factor sign-in, automatic renewal | Confirm both |
| Harmful page published | Stolen GitHub account | History and rollback | Gap 1 and 3 |
| Fake donation page | Copied site on a similar address | Share only the official address | Report copies quickly |
| Secret published by mistake | Key pasted into a file | Training | Gap 2 |
| Harmful build package | A tool is taken over | Fixed versions | Gap 2 and 5 |
| Photo used without consent | Missing record | Review, same-day removal | Gap 4 |
| Spam or harmful messages | Form misuse | Spam trap, FormSubmit checks | Do not open unknown attachments |

## If something goes wrong

1. **Contain.** Change the password or key, end other sessions, and roll back the site if needed.
2. **Tell** the board contact and webmaster at once. Use a phone if email may be affected.
3. **Record** what happened, when, and which data was involved.
4. **Get advice** if personal data may be exposed. The law may set a deadline for telling people or a regulator. This document is not legal advice.
5. **Fix** the cause, check the site, and update this document.

**A photo must come down:** follow "Remove a photo on request" in the [webmaster guide](training/webmaster-guide.md).

## Regular checks

| When | Check |
|------------------|-----------------------------------------------------------------------|
| Every change | No private data, photo permission confirmed, a second person reviewed it |
| Monthly | GitHub alerts, form test, unknown sign-ins |
| Every three months | Access lists, `npm audit`, outside services still in use |
| Every year | Domain renewal, policies, this document, practice recovery |

Tests are on the Security sheet of the [testing matrix](05-testing-matrix.xlsx).
