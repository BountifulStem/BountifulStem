# Cloudflare deployment guide

Version 1.2, 2027-01-01. For the webmaster and developers. Board members can read "Before you start" and "What will change".

This guide moves the website from GitHub Pages to Cloudflare and connects bountifulstem.org.

**Status: prepared, not deployed.** The repository is ready. Nothing has been created on Cloudflare. The configuration was tested with a dry run and a local copy of Cloudflare's server. The live steps, including the domain and email, have not been tested.

## Where the domain stands today

Read from the public DNS on 2027-01-01. Nothing was changed.

| Part | Today |
|------------------------|--------------------------------------------------------------|
| DNS provider (nameservers) | Microsoft 365: `ns1` to `ns4.bdm.microsoftonline.com` |
| Email | Microsoft 365 |
| Website | `198.54.125.244`, a server named `business39-3.web-hosting.com`. This looks like Namecheap shared hosting. Confirm it in the Namecheap account |
| DNSSEC | Off |
| Registrar | Namecheap, from the public .org registry |
| Expires | 2027-03-04. Renew it, or confirm that automatic renewal is on, before the move |

## Cloudflare or Namecheap

| Topic | Cloudflare (recommended) | Namecheap hosting |
|------------------|----------------------------------|----------------------------------|
| Publishing | Automatic after each approved change | Files must be uploaded, or a separate upload job set up |
| Hosting cost | Free for static files | Paid hosting plan |
| Previews and rollback | Built in | Not built in |
| Old addresses and security headers | Ready and tested | Would need a new `.htaccess` file |
| DNS and email | DNS moves to Cloudflare, so every mail record must be copied | No DNS change if the website stays on the same server |

Keep the domain registered at Namecheap. Only its nameservers change, in Phase 4. To do that in Namecheap, open **Domain List**, **Manage**, **Nameservers**, and choose **Custom DNS**.

Namecheap hosting is the fallback if the board does not want to touch the DNS. It replaces WordPress in the same place, so a tested backup is needed first.

## What will change

| Topic | Today | After the move |
|---------------|------------------------------------|---------------------------------------|
| Hosting | GitHub Pages | Cloudflare Workers with static files |
| Address | bountifulstem.github.io/BountifulStem/new/ | bountifulstem.org |
| Version shown | Two: the first copy, and the new one under `/new/` | One: the approved version |
| Editing | GitHub | GitHub, with no change |
| Checking a change | On your computer | A preview address for every branch |
| Old addresses | Pages that forward the visitor | True permanent redirects |
| Undoing a release | Revert on GitHub | Revert on GitHub, or roll back in Cloudflare |

Cloudflare offers two products for this kind of site, Pages and Workers. This guide uses **Workers with static assets**, which Cloudflare recommends for new projects. Only finished files are uploaded. There is no server program.

## Cost

Cloudflare states that requests for static files are free and unlimited. Limits on the free plan:

| Limit | Free plan | This site |
|---------------------------------|------------|---------------------------------------------|
| Files per version | 20,000 | About 850 |
| Size of one file | 25 MiB | Largest about 0.4 MB |
| Build minutes per month | 3,000 | Usually a few minutes for each change |
| Builds at one time | 1 | Others wait their turn |

Domain renewal and email are separate costs. Check [current limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) before starting.

## Before you start

- [ ] The board has approved the version now shown under `/new/`
- [ ] The board has approved the move and a date
- [ ] A Cloudflare account exists, owned by the foundation and not by one person
- [ ] Two people can sign in, both with two-factor authentication
- [ ] You have Admin access to the GitHub repository
- [ ] You can sign in to the domain registrar, which is where the domain is renewed
- [ ] You can sign in to the current DNS provider. The public DNS shows Microsoft 365
- [ ] The WordPress site is backed up and stays running
- [ ] High-priority items in the [testing matrix](05-testing-matrix.xlsx) are reviewed

**Allow a quiet period for the domain move.** Avoid campaign launches and events. Nameserver changes can take up to a day or more to reach everyone.

## Phase 1: Prepare the repository

**Done on 2027-01-01.** The files are in the repository. They do not affect GitHub Pages, so both hosts can run side by side.

To check them on your computer:

1. Install and build:

   ```bash
   npm ci && npm run build
   ```

2. Test without uploading. No sign-in is needed:

   ```bash
   npx cf deploy ./_site --dry-run
   ```

   The last line should be `--dry-run: exiting now.` with no errors above it.

### What each file does

| File | Job |
|-----------------------------|-------------------------------------------------------------|
| `cloudflare.config.ts` | Names the Worker `bountifulstem`, shows the site's own 404 page, and keeps addresses ending in `/` |
| `src/cloudflare-redirects.njk` | Creates `_redirects` from `redirects.json`, so old addresses stay in one list |
| `src/cloudflare-headers.njk` | Creates `_headers`: basic security headers, and long caching for resized photos |
| `cf` in `package.json` | The Cloudflare tool. The lock file keeps the version the same for everyone |

Do not add a `wrangler.jsonc` or `wrangler.toml` file. Many online examples use Wrangler, an older tool. Having both confuses the setup.

## Phase 2: Connect GitHub to Cloudflare

Button names may differ slightly, because Cloudflare updates its dashboard often.

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Open **Workers & Pages** and select **Create application**.
3. Choose to import from **GitHub**.
4. When GitHub asks, install the Cloudflare app for the **BountifulStem** organization. Choose **Only select repositories** and pick `bountifulstem`.
5. Select the repository and enter:

   | Setting | Value |
   |-------------------------------------------|-----------------------------------------------|
   | Worker or project name | `bountifulstem` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx cf deploy ./_site` |
   | Preview command | `npx cf previews deploy ./_site` |
   | Root directory | Leave empty |
   | `NODE_VERSION` build variable | `22.23.2` or the current LTS version |

6. Do **not** set `PATH_PREFIX`. That is only for the GitHub Pages subfolder.
7. Select **Save and Deploy**.
8. Watch the build log. It should list 73 written files: 69 pages, the sitemap, the robots file and the two Cloudflare files.

The project name must match `name` in `cloudflare.config.ts`, or builds fail.

## Phase 3: Test on the temporary address

Cloudflare gives the site an address ending in `workers.dev`.

1. Open it on a phone and a computer.
2. Run every "Before" test on the **Cloudflare move** sheet.
3. Check an old address, such as `/contact-us-1/`. It should open the Contact page.
4. Check `/nope/`. It should show the page-not-found message.
5. Turn on previews: open the Worker, then **Settings**, **Builds**, **Previews Base**, and turn on **Builds for Preview branches**.
6. Push a small test branch and open its preview address. The main site must not change.
7. Open Donate. If the form does not load, check whether the Donorbox campaign limits the websites that can show it.

Preview addresses are not listed in search engines, but anyone with the link can open them.

Fix every problem now. Visitors have not been affected yet.

## Phase 4: Move the domain's DNS

This is the riskiest phase. **The same DNS settings control the foundation's email.** A missing record can stop mail.

### 4.1 Record what exists

1. Sign in to the current DNS provider.
2. Export or take screenshots of **every** record. Store them privately.
3. Mark the mail records. For Microsoft 365 these usually include:

   | Type | Name | Used for |
   |--------|----------------------------|------------------------------------------------------|
   | MX | `@` | Receiving mail |
   | TXT | `@` | SPF, which lists who may send mail, and domain ownership checks |
   | CNAME | `autodiscover` | Setting up mail apps |
   | CNAME | `selector1._domainkey`, `selector2._domainkey` | DKIM, which signs outgoing mail |
   | TXT | `_dmarc` | Rules for suspicious mail |

   Your list may differ. Copy what is there, not this example.

4. Compare your list with these records, which were visible in the public DNS on 2027-01-01. A public lookup cannot list everything, so the provider's own list is the one to trust.

   | Type | Name | Points to |
   |-------|--------------------------|--------------------------------------------|
   | MX | `@` | `bountifulstem-org.mail.protection.outlook.com`, priority 0 |
   | TXT | `@` | `v=spf1 include:spf.protection.outlook.com -all` |
   | TXT | `@` | Two ownership checks, starting `MS=` and `mscid=` |
   | CNAME | `autodiscover` | `autodiscover.outlook.com` |
   | CNAME | `enterpriseregistration` | `enterpriseregistration.windows.net` |
   | CNAME | `enterpriseenrollment` | `enterpriseenrollment-s.manage.microsoft.com` |
   | CNAME | `sip` | `sipdir.online.lync.com` |
   | CNAME | `lyncdiscover` | `webdir.online.lync.com` |
   | SRV | `_sip._tls` | `100 1 443 sipdir.online.lync.com` |
   | SRV | `_sipfederationtls._tcp` | `100 1 5061 sipfed.online.lync.com` |
   | TXT | `default._domainkey` | A DKIM key, probably for mail sent by the WordPress server |
   | A | `@`, `mail`, `ftp`, `cpanel`, `webmail` | `198.54.125.244` |
   | CNAME | `www` | `bountifulstem.org` |

**Found while checking:** no DMARC record and no Microsoft 365 DKIM records (`selector1`, `selector2`) were visible. They help stop others sending mail in the foundation's name. Ask whoever manages Microsoft 365 about adding them. This is separate from the website move.

### 4.2 Turn off DNSSEC if it is on

It was off on 2027-01-01. Check again on the day.

1. At the registrar, look for **DNSSEC** or **DS records**.
2. If it is on, turn it off and **wait at least 24 hours**. If you change nameservers while it is on, the domain can stop working.

### 4.3 Add the domain to Cloudflare

1. In Cloudflare, open **Domains** and choose **Onboard a domain**.
2. Enter `bountifulstem.org` and pick the free plan, unless the board has approved another.
3. Let Cloudflare scan the current records. **The scan can miss some.**
4. Compare every record with your saved list. Add what is missing.
5. Set all mail records to **DNS only** (gray cloud).
6. Leave the website records as they are, so the current WordPress site keeps working.
7. Ask a second person to check the list.

### 4.4 Change the nameservers

1. Copy the two nameservers Cloudflare gives you.
2. At the **registrar**, replace the current nameservers with those two.
3. Wait for Cloudflare to email that the domain is active.
4. Visitors should still see the WordPress site, because its records were copied.
5. Send mail to and from info@bountifulstem.org using an outside account. Check that both arrive.

**Stop here if mail does not work.** Compare the records again, or put the old nameservers back.

If the registrar does not allow outside nameservers, stop and ask its support team.

## Phase 5: Point the domain to the new site

Choose a time when two people are available.

1. In Cloudflare, open the domain, then **DNS**, **Records**.
2. Write down the web records for `@` (the main address) and `www`. You need them to undo the move.
3. Delete only the **A**, **AAAA** or **CNAME** records for `@` and `www`. Never delete MX or TXT records. The site is unavailable from now until step 5 finishes.
4. In `cloudflare.config.ts`, turn on the prepared line:

   ```ts
   domains: ["bountifulstem.org"],
   ```

5. Merge that change to `main`. The build connects the domain and Cloudflare creates the DNS record and certificate. To shorten the gap, have the pull request approved beforehand and do steps 3 and 5 together.
6. If the build token is not allowed to connect the domain, add it by hand: open the Worker, then **Settings**, **Domains & Routes**, **Add**, **Custom Domain**, and enter `bountifulstem.org`.
7. Add the `www` address:
   - In **DNS**, add an **A** record named `www` pointing to `192.0.2.0`, set to **Proxied** (orange cloud). This is a reserved placeholder address.
   - In **Rules**, use the **Redirect from WWW to root** template and deploy it.
8. In **SSL/TLS**, **Edge Certificates**, turn on **Always Use HTTPS**.
9. Open these addresses in a private window. All should reach the new site:
   - `https://bountifulstem.org`
   - `http://bountifulstem.org`
   - `https://www.bountifulstem.org/about-us/`
10. Run every "After the move" test on the Cloudflare move sheet.

## Phase 6: Finish

1. Send a real message through the Contact form. FormSubmit may ask for activation again at the new address.
2. Confirm that the Donorbox form loads. A real test gift needs board approval.
3. Open `https://bountifulstem.org/robots.txt` and `https://bountifulstem.org/sitemap.xml`. Then add the site to Google Search Console and submit the sitemap address.
4. Watch the site and the mailbox for a few days.
5. Stop GitHub Pages publishing: open **Actions**, **Deploy to GitHub Pages**, the three-dot menu, **Disable workflow**. Then open **Settings**, **Pages** and unpublish the site.
6. Update the "Hosting and domain" part of the root `README.md`.
7. Turn DNSSEC on again in Cloudflare, and add the DS record it gives you at the registrar.
8. Keep WordPress for the period the board agrees, then cancel it. **Check first that it does not also provide the domain or email.**
9. Record the owners, renewal dates and sign-in locations privately.

## How to undo the move

| Situation | What to do |
|--------------------------------------|----------------------------------------------------|
| A new release is faulty | In Cloudflare, open the Worker, **Deployments**, the three-dot menu beside the last good version, **Rollback**. Then fix or revert the change on GitHub, or the next build will bring the fault back |
| The new site has a serious problem after Phase 5 | Remove the custom domain from the Worker, then put back the web records from Phase 5, step 2. If `domains` stays in the configuration, the next build connects it again, so revert that change too |
| Mail stopped after Phase 4 | Add the missing records in Cloudflare. If you cannot find the cause, put the old nameservers back at the registrar |

Cloudflare keeps the last 100 versions, and all versions from the last 30 days. It cannot give back the source files of a version, so GitHub remains the master copy.

## Publishing by hand

Use this only if automatic builds are unavailable. It publishes whatever is on your computer, so start from an up-to-date `main`.

```bash
git switch main && git pull && npm ci && npm run build
```

```bash
npx cf auth login
```

```bash
npx cf deploy ./_site
```

For another automation service, store a Cloudflare API token as a secret named `CLOUDFLARE_API_TOKEN`. Never put it in a file.

## Common problems

| What you see | Likely cause | What to do |
|----------------------------|------------------------------|-------------------------------|
| Build fails at the deploy step and mentions the name | Worker name and configuration name differ | Make both `bountifulstem` |
| `cf` is not found | The package was not committed | Commit `package.json` and `package-lock.json` |
| Build says Node is too old | `cf` needs 22.19 or newer | Set `NODE_VERSION` |
| Pages have no styling and links contain `/BountifulStem/` | `PATH_PREFIX` is set | Remove that variable and build again |
| The custom domain is refused | A record for that name still exists | Delete the old web record and try again |
| "Certificate" warning just after the move | The certificate is still being issued | Wait a short time and try again. Check the domain is active |
| `www` does not work | Placeholder record missing or gray | Add it and set it to Proxied |
| Preview has no address | Preview builds are off, or the preview command is wrong | Check Phase 2 and Phase 3, step 5 |
| Old page still shows | Browser or DNS is remembering it | Try a private window or another network |

## Official Cloudflare pages

- [Moving from GitHub Pages](https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/) (its examples use Wrangler)
- [The cf tool: develop, build and deploy](https://developers.cloudflare.com/cf/projects/)
- [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Add a domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/)
- [Custom domains and www](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
