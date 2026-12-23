# Automated Medical Insurance SEO Blog — Setup & Operations Guide

## 1. Architecture Summary

- **Existing Stack Preserved**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Netlify deployment, Netlify Forms (`public/__forms.html`), English/Korean navigation switcher, California CDI #6020496 & CMS compliance notices.
- **CMS & Storage**: Git-backed structured JSON CMS in `content/blog/`:
  - `content/blog/articles/` — Live published articles
  - `content/blog/staging/` — Staging test articles (never published publicly unless promoted)
  - `content/blog/drafts/` — Articles blocked by the 90/100 quality gate or flagged for human review
  - `content/blog/runs/` — Daily batch completion reports
  - `content/blog/refresh-reports/` — Automated content refresh & broken-link audit logs
  - `content/blog/analytics/snapshot.json` — Verified GA4 & Google Search Console telemetry (zero fabricated data)
  - `content/blog/registry.json` — Topic rotation & duplicate prevention ledger
- **Single Weekday Automation**: `.github/workflows/daily-blog-publish.yml`
  - Runs **Monday through Friday at 6:00 AM `America/Los_Angeles`** (DST-aware across PST/PDT)
  - Publishes **1 unique, fact-checked article every weekday** (5 articles/week)
  - **Saturday and Sunday are strictly excluded** at both the cron schedule (`1-5`) and runtime guard levels
  - Verifies `npm run build` before committing; commits atomically so Netlify runs **one** clean deploy per weekday

---

## 2. One-Time Activation Checklist (What You Need to Provide)

Because `git` is not installed on this local machine and your GitHub/Netlify secrets are private, complete these three steps to enable live weekday publishing on `https://github.com/jangssch21/candid-cassata-e6d38a`:

### Step A — Push This Codebase to GitHub (`jangssch21/candid-cassata-e6d38a`)
Push all changes in this folder (including `.github/workflows/daily-blog-publish.yml`, `netlify.toml`, `src/`, `scripts/blog/`, `content/blog/`, and `public/`) to your `main` branch on GitHub.  
*(Note: `.gitignore` prevents `.env.local` and `backups/` from ever being committed.)*

### Step B — Add Required GitHub Actions Secrets
In GitHub → **Repository Settings → Secrets and variables → Actions → New repository secret**:

| Secret Name | Required? | Purpose |
|---|---|---|
| `GEMINI_API_KEY` *(or `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`)* | **Required (at least one)** | Powers daily AI article drafting & secondary AI fact-check pass |
| `NEXT_PUBLIC_SITE_URL` | Optional | Your canonical site URL (defaults to `https://ultraproone.com`) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`) — also set in Netlify Environment Variables |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional | Google Search Console HTML meta tag verification token — also set in Netlify Environment Variables |
| `GA4_PROPERTY_ID` | Optional | Numeric GA4 Property ID for automated traffic/conversion sync |
| `GSC_SITE_URL` | Optional | Verified Search Console property URL (e.g., `sc-domain:ultraproone.com`) |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Optional | JSON key for a read-only Google Cloud service account granted access to GA4 & GSC |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `OWNER_EMAIL` | Optional | Daily completion & failure alert emails |
| `NOTIFICATION_WEBHOOK_URL` | Optional | Slack/Discord/Teams webhook for daily run alerts |
| `NETLIFY_BUILD_HOOK_URL` | Optional | Only needed if Git auto-deploys are disabled on Netlify |

### Step C — Verify GitHub Actions Workflow Permissions & Schedule
1. In GitHub → **Settings → Actions → General → Workflow permissions**, select **Read and write permissions** so the bot can commit each weekday batch back to `main`.
2. Open the **Actions** tab → **Daily Medical Insurance Blog (Mon-Fri 6 AM PT)** and confirm the workflow is **Enabled**.
3. Run **Run workflow → mode: `staging`** once to verify your API key end-to-end before the first 6:00 AM PT weekday run.

---

## 3. Useful Commands

- `npm run blog:test` — Run all 8 automated pipeline tests (weekend exclusion, 1-article weekday staging run, QA gate, idempotency, sitemap isolation, refresh audit, analytics honesty)
- `npm run blog:staging` — Generate 1 article into staging (`content/blog/staging/`) without publishing publicly
- `BLOG_INCLUDE_STAGING=true npm run dev` — Preview staged articles locally at `http://localhost:3000/blog`
- `npm run blog:promote-staging` — Promote approved staging articles to live (`content/blog/articles/`) and update `public/sitemap.xml`
- `npm run blog:publish` — Run a live 1-article weekday publish (blocked automatically on Saturday & Sunday)
- `npm run blog:refresh-audit` — Audit older articles for outdated plan years, regulatory staleness, and broken external links
- `npm run blog:analytics-sync` — Sync real GA4 & Google Search Console metrics (when configured)
- `npm run blog:translate` — Translate any existing articles missing Korean (`translations.ko`); pass `--include-staging` to include staging articles
