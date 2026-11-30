# Handover: Acumen Academy (LMS)

Context for a new Claude Code session continuing this project on the owner's PC.

## The owner and how they work
- South African founder, also runs **Vantage Learner** (a separate K-12 edtech product). **This project must stay completely separate from Vantage Learner**: no shared code, database, branding or ports.
- They want Claude to **own the project like a manager**: work autonomously, make decisions and move on, and work in parallel (sub-agents) where possible. Don't ask for permission on routine choices; report outcomes plainly and honestly.
- Direct communicator, so skip the waffle. **Check facts before acting** (e.g. ports in use) rather than assuming.
- **Port 3000 is taken** by their other apps. This app uses **port 4329** (their choice). Always check what's listening before starting servers.
- Environment: **Windows PC (computer name OSMAN), dev only, no cloud hosting yet.** Projects folder: `C:\Dev`.
- Separate repo `shanuhoosen/praxis` is their **book**. Do not touch it.

## What the product is
**Acumen Academy** (working name; change via `site.name` in `src/config/site.ts`) is a paid online training site for **practical business skills**, aimed at working professionals and business owners in South Africa (ZAR, PayFast, POPIA). Repositioned in November 2026 from "soft skills" to "business skills" when the founder courses were added.

- **47 courses in 10 tracks**. Course list: `src/content/catalog.ts`.
  - The original 27, for professionals: How the Business Works, Strategic Thinking, Communication & Influence, Working with People, Execution & Ownership, Growth & Leadership.
  - 20 added in November 2026, for owner-entrepreneurs: **Finance for Founders** (9: cash flow, bookkeeping, working capital, SA tax, pricing, budgeting, funding, financial modelling, valuation), **Starting a Business** (4), **Growing the Business** (4), **The Owner's Mindset** (2), plus **Business Writing & Email** in Communication & Influence.
  - Two ordered paths on the home page: `starterPath` (professionals) and `founderPath` (owners).
- **Fact review:** the founder courses contain tax, legal and funding facts that date. Each course file opens with a `VOLATILE FACTS` comment; `docs/FOUNDER_COURSES_FACT_REVIEW.md` collects them for a tax practitioner and an attorney to review before launch. Tax figures are for 2026/27 and need a refresh after each February Budget.
- **Deliberately separate for now:** tool and technical courses (Excel, PowerPoint, AI at work). They need downloadable practice workbooks in the lesson player first.
- Each course: 4–5 modules, 8–15 lessons, interactive branching **scenarios**, private **reflections**, a 4-question **knowledge check** per module, a 12-question **final assessment** (70% pass), and a **certificate** on completion. About 190k words in total; all courses pass `npm run validate:content`.
- **Pricing** (`src/config/site.ts`): single course R499 (lifetime), All-Access R2,499 (12 months), Teams R1,999 per seat per year (minimum 5). 14-day refund if less than 25% of the course is completed. The first lesson of each course is a free preview. Coupon `LAUNCH20` = 20% off.

## Status: built and tested, running in dev
Repo: **github.com/shanuhoosen/LMS**, branch `main`. Everything is committed.

| Area | State |
|---|---|
| Marketing site (home, catalogue, course pages, pricing + team calculator, teams/B2B enquiry, about, FAQ, contact, legal, SEO) | Done |
| Learner app (signup/login/reset, dashboard, lesson player, quizzes graded on the server, certificates + public `/verify`, account) | Done |
| Commerce (checkout, coupons, **mock** payments + **PayFast** with signature/ITN verification) | Done; PayFast not yet tested against the live sandbox |
| Teams (seats, email invites, progress dashboard, CSV) | Done |
| Admin `/admin` (KPIs, users, grant/revoke access, orders + refunds, coupons, course analytics, teams, leads) | Done |
| All 47 courses of content (27 original + 20 founder courses) | Done; founder courses need professional fact review |

Testing done in the cloud session:
- Each workstream ran its own Playwright end-to-end tests: learner (37 steps), commerce (41 steps), and every marketing page at mobile and desktop widths.
- 25/25 PayFast checks passed.
- An integrated end-to-end test passed (signup → buy All-Access → complete a full course → certificate → verify), and so did a coupon test.

Fixes made during integration:
- Scenario options are shuffled deterministically. The best answer had been in slot 2 64% of the time.
- `fulfilOrder` is now atomic, so simultaneous payment confirmations can't double-grant access.
- Course hours are derived from the actual lesson minutes.

## Tech stack (see `AGENTS.md` for conventions)
- Next.js 15 (App Router, Server Actions), React 19, TypeScript, Tailwind 3
- Prisma 6 with **SQLite** in dev (`prisma/dev.db`); Postgres for production
- jose JWT sessions in httpOnly cookies, bcrypt, zod
- Key shared files:
  - `src/lib/{auth,access,catalog,db,email}.ts`
  - `src/content/schema.ts` (course schema)
  - `src/content/courses/<slug>.ts` (content)
  - `src/config/site.ts` (brand and pricing)
  - `prisma/schema.prisma`

## Immediate next step (what the owner asked for)
**Run it on their PC:**
1. Check that Node.js 22+ is installed (`node -v`). If not, install the LTS release, e.g. `winget install OpenJS.NodeJS.LTS`.
2. Check port 4329 is free: `netstat -ano | findstr :4329`.
3. In `C:\Dev`, run `git clone https://github.com/shanuhoosen/LMS.git` (skip if already cloned), then `cd LMS`.
4. Run `start-dev.bat`. It installs dependencies, creates `.env`, sets up the DB, seeds the admin user and starts on 4329 (or the next free port).
5. Confirm http://localhost:4329 loads. Admin login: `admin@example.com` / `ChangeMe123!`.

Payments are in **mock mode**: checkout shows "Simulate successful payment". Emails (receipts, invites, password resets) print in the terminal until `RESEND_API_KEY` is set.

## Open items and backlog
- [ ] **Brand name and domain:** "Acumen Academy" is a placeholder.
- [ ] **Professional fact review of the founder courses:** a tax practitioner and an attorney work through `docs/FOUNDER_COURSES_FACT_REVIEW.md`. Priorities: the CIPC fees (some from secondary sources), the small-business CGT relief figures, the Small Claims Court limit and the B-BBEE ESD percentages.
- [ ] **Tool courses (later wave):** add workbook downloads to the lesson player, then build Spreadsheets for Business, Excel for Financial Modelling, Presentations That Get Decisions and AI at Work.
- [ ] **Legal review** of `/legal/terms`, `/legal/privacy` and `/legal/refunds`. Fill in the company registration number, Information Officer and VAT number.
- [ ] **PayFast sandbox test:** needs a tunnel (cloudflared or ngrok) because PayFast can't reach localhost. Steps are in README.md.
- [ ] **Real email:** add a Resend API key and verify the sending domain.
- [ ] Production hardening:
  - Postgres
  - a strong `AUTH_SECRET`
  - rate limiting shared across instances (login rate limiting is currently in-memory)
  - PayFast source-IP check
- [ ] Possible later features (not requested yet):
  - prorated seat top-ups (top-ups currently charge a full year for all seats)
  - VAT split on revenue
  - a newsletter sender (subscribers are only stored as leads)
  - certificate OG images
