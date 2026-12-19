# Move approach.live from Lovable to GitHub Pages, keeping info@approach.live working

Written 2026-12-19. The DNS facts below were read from public DNS records on that date.

**The idea:** GitHub hosts the website. In GoDaddy you change **only two web records** (`A @` and `A www`). Every mail record stays exactly as it is. There is a dry run before the switch and a rollback after it.

## 0. What changes and what doesn't

| | |
|---|---|
| **Changes** | GoDaddy DNS for `approach.live`: the `A @` and `A www` records (now `185.158.133.1`, which is Lovable) |
| **Does not change** | Your Outlook mail (`info@approach.live`) and every mail/Microsoft record (full list in Part 5) |
| **Stays on Lovable** | The database, the Support and Investor forms, the `/admin` page (Lovable Cloud). The new site calls the same backend, so they keep working. **Do not delete the Lovable project or let its plan lapse.** |
| **Not involved** | `approach.info` is a different domain (registered at Sav.com, parked). Nothing here touches it. |

---

## Part 1: Put the code on GitHub (about 10 min)

- [ ] **1.1** Create a free account at <https://github.com> (skip if you have one).
- [ ] **1.2** Upload this folder as a **new, Public repository** named `approach-website`. Public is required: free GitHub Pages only works for public repositories (see Caveats). Pick one method:

**Method A: GitHub Desktop (easiest)**
1. Install <https://desktop.github.com> and sign in.
2. *File > Add local repository* > choose this folder. When it says "not a Git repository", click **create a repository**, keep the name `approach-website`, click **Create repository**.
3. Click **Commit to main**, then **Publish repository**. **Untick** "Keep this code private". Click **Publish**.

**Method B: Command line** (Git and the GitHub CLI `gh` are already installed on this PC)
```powershell
cd "C:\Users\36706\Documents\work\Approach_website\approach-website-github"
gh auth login
git init -b main
git add .
git commit -m "Initial import of Approach website"
gh repo create approach-website --public --source . --push
```
If `git commit` says "Please tell me who you are", run `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"` (your own values), then repeat the commit.

> Don't drag-and-drop this folder into the GitHub web page: it can't create the hidden `.github` folder that does the publishing.

- [ ] **1.3** On github.com, check the repo shows `.github/workflows/deploy.yml`, `scripts/`, `src/`, `package.json`.

## Part 2: Turn on GitHub Pages (about 5 min)

- [ ] **2.1** Repo > **Settings** > **Pages** > *Build and deployment* > **Source = GitHub Actions**.
- [ ] **2.2** Repo > **Actions** tab. The first run, started by your upload, may show a red X because Pages wasn't enabled yet. That is normal: open it and click **Re-run all jobs**.
- [ ] **2.3** Wait for two green checks (*build*, *deploy*; about 2 minutes).

> Ignore `wsYYnb3.github.io/approach-website`. It looks blank because the site is built to live at the root of a domain. Use the dry run below.

## Part 3: Dry run on preview.approach.live (recommended, about 15 min)

`approach.live` is serving visitors today, so test the new site on a spare address first. Adding one extra record cannot affect mail.

- [ ] **3.1 GoDaddy:** My Products > Domains > `approach.live` > **DNS** > **DNS Records** > **Add New Record**: Type `CNAME`, Name `preview`, Value `wsYYnb3.github.io`, TTL default > Save.
- [ ] **3.2 GitHub:** repo > Settings > Pages > **Custom domain** = `preview.approach.live` > Save. When the DNS check turns green (minutes), tick **Enforce HTTPS** (the certificate can take up to ~1 hour).
- [ ] **3.3 Test `https://preview.approach.live`:**
  - Home page loads. Reload on `/investors`, `/showcase`, `/legal/privacy`, `/child-safety`, `/delete-account`, `/support` (all must load, not show a GitHub 404).
  - Send a message through the footer **Support** form. It must arrive in your Outlook inbox. This proves the backend and the mail path.
  - Open `/admin` and sign in.

## Part 4: The switch (about 10 min; pick a quiet hour)

- [ ] **4.1** In GoDaddy DNS, **take a screenshot of the whole record list.** This is your backup.
- [ ] **4.2 GitHub first:** Settings > Pages > **Custom domain** = `approach.live` > Save.
- [ ] **4.3 GoDaddy:** delete **only** these two records:
  - `A` `@` `185.158.133.1`
  - `A` `www` `185.158.133.1` (a `www` CNAME cannot coexist with an `A`, so it must go first)

  Also delete any **Forwarding** entry for `approach.live` if one exists.
- [ ] **4.4 GoDaddy:** add these records:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `wsYYnb3.github.io` |

  Optional IPv6, four more `AAAA` records on `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
- [ ] **4.5** Delete the `preview` CNAME from 3.1 (it no longer works once the domain moved).
- [ ] **4.6 GitHub:** when Settings > Pages shows the DNS check green, tick **Enforce HTTPS**.

Heads-up: for anywhere from a few minutes to about an hour, some visitors still see the old Lovable site, and some may see a certificate warning on `https://approach.live` until GitHub issues its certificate. That is the normal switch-over window.

## Part 5: Prove the mail is intact, and roll back if needed

- [ ] **5.1 Check DNS** (PowerShell):
```powershell
nslookup approach.live 8.8.8.8                # four 185.199.x.153 addresses = site moved
nslookup -type=MX approach.live 8.8.8.8       # must still say approach-live.mail.protection.outlook.com
nslookup www.approach.live 8.8.8.8            # wsYYnb3.github.io
```
- [ ] **5.2 Check mail:** send an email to `info@approach.live` from another account (e.g. Gmail) and confirm it arrives; send one out from Outlook and confirm it is received. Re-run the Support form test from 3.3 on `https://approach.live`.

**Rollback (if anything looks wrong):** in GoDaddy delete the four GitHub `A @` records and the `www` CNAME, then re-add `A @ 185.158.133.1` and `A www 185.158.133.1`. The old Lovable site is untouched, so it is back within minutes. **If mail ever misbehaves**, compare against your screenshot and the table below and restore any missing row exactly as written.

### Records you must NOT touch (snapshot of 2026-12-19)

| Type | Host | Value | What it does |
|---|---|---|---|
| **MX** | `@` | `0 approach-live.mail.protection.outlook.com` | **Delivers your Outlook mail. Most important.** |
| TXT | `@` | `v=spf1 include:secureserver.net -all` | Your mail passes spam checks |
| TXT | `@` | `NETORG20187024.onmicrosoft.com` | Microsoft 365 ownership |
| TXT | `@` | `google-site-verification=dL6w…` | Google ownership check |
| CNAME | `autodiscover` | `autodiscover.outlook.com` | Outlook auto-setup |
| CNAME | `email` | `email.secureserver.net` | GoDaddy webmail |
| CNAME | `lyncdiscover` | `webdir.online.lync.com` | Teams / Skype |
| CNAME | `sip` | `sipdir.online.lync.com` | Teams / Skype |
| CNAME | `msoid` | `clientconfig.microsoftonline-p.net` | Microsoft 365 sign-in |
| SRV | `_sip._tls` | `sipdir.online.lync.com` port 443 | Teams / Skype |
| SRV | `_sipfederationtls._tcp` | `sipfed.online.lync.com` port 5061 | Teams / Skype |
| TXT | `_dmarc` | `v=DMARC1; p=none; …rua=mailto:dmarcreports@lovable.dev` | Mail reporting |
| **NS** | `notify` | `ns3.lovable.cloud`, `ns4.lovable.cloud` | **Sends the website forms' emails to info@approach.live** |
| TXT | `_lovable` | `lovable_verify=…` | Lovable ownership (harmless to keep) |
| NS | `@` | `ns41/ns42.domaincontrol.com` | GoDaddy's own servers (not editable) |

Also: never let the GoDaddy Microsoft 365 plan or the `approach.live` registration lapse.

---

## Updating the site later

Change files, commit, push to `main`; GitHub rebuilds and publishes in about 2 minutes (repo > Actions). If you add a page route in `src/App.tsx`, add it to `ROUTES` in `scripts/pages-fallback.mjs` too.

Your README says the Lovable project already syncs with a GitHub repo. To keep editing in Lovable and have it auto-publish to `approach.live`, copy just `.github/workflows/deploy.yml` and `scripts/pages-fallback.mjs` into *that* repo (it must also be public for free Pages) and do Parts 2-4 there.

## Caveats

- **Public repo = public code.** The database layout (`supabase/migrations`) and email function code become viewable. There are no passwords in it; the only keys are the Supabase *publishable* URL/key in `.env`, which already ship inside the live site's JavaScript. For a private repo use a paid GitHub plan, or Cloudflare Pages / Netlify (free, can build from a private repo).
- **`package-lock.json` was regenerated.** The original was out of date (Lovable builds with bun, so npm's lockfile was never kept in sync) and GitHub's install step would have failed on it. Library versions may differ slightly from Lovable's within the ranges in `package.json`. A clean install, the build and the app's 10 tests all passed before you got this folder, but compare the live site with the old one once.
- **Left unchanged on purpose:** the Open Graph preview image (hosted on Lovable's storage) and the "Get Approach" buttons (they go to the separate app at `myapproach.lovable.app`).
- **Not copied into this folder:** `node_modules`, `dist`, the bun lockfiles, `.lovable/` (Lovable's internal planning notes) and `roadmap.md`. Your original folder is untouched.
