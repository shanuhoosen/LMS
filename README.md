# Acumen Academy

A practical business-skills learning platform for professionals and business owners: **47 scenario-based courses across 10 tracks**, with
single-course purchases, an annual All-Access Pass, team seats, certificates and an admin back office.
Built for the South African market: prices in ZAR, PayFast payments and a POPIA-aligned privacy policy.

## Run it on your PC (Windows)

1. Install **Node.js 22 LTS** from https://nodejs.org (accept the defaults).
2. Get the code:
   ```
   git clone https://github.com/shanuhoosen/LMS.git
   cd LMS
   ```
3. Double-click **`start-dev.bat`** (or run it from a terminal).

The script does the following:
- It installs dependencies (first run only).
- It creates `.env` from `.env.example`.
- It sets up the local SQLite database and seeds the admin account and a launch coupon.
- It starts the app on **http://localhost:4329** and opens your browser.

If port 4329 is already taken, the script tries the next free port and tells you which one it's using. It never touches ports your other apps use.

macOS/Linux: `./start-dev.sh`. To run the steps by hand: `npm install && npm run setup && npm run dev`.

### Logins after first run
| What | Value |
|---|---|
| Admin | `admin@example.com` / `ChangeMe123!` (change in `.env` **before** first run, or change the password in Account) |
| Test coupon | `LAUNCH20` (20% off) |
| Payments | **Mock mode**: checkout shows "Simulate successful payment", so no real money moves |

## What's inside

| Area | URLs |
|---|---|
| Marketing | `/` home, `/courses` catalogue (filter/search), `/courses/[slug]`, `/pricing` (team calculator), `/teams` (B2B enquiry), `/about`, `/faq`, `/contact`, `/legal/*` |
| Learner | `/signup`, `/login`, `/forgot-password`, `/dashboard`, `/learn/[slug]` (lesson player, interactive scenarios, reflections, knowledge checks, final assessment), `/account` |
| Certificates | `/certificates/[id]` (print / save as PDF, share on LinkedIn), `/verify/[id]` (public verification) |
| Commerce | `/checkout?product=course&course=…` · `?product=all-access` · `?product=team&seats=N`, coupons, PayFast + mock |
| Teams | `/team` (seat management, invites, progress dashboard, CSV export), `/invite/[token]` |
| Admin | `/admin`: revenue KPIs, users (grant/revoke access), orders (refund, CSV), coupons, course analytics, teams, leads |

**Free preview:** the first lesson of every course is open without an account.
**Certificates:** issued automatically when a learner completes every lesson and passes the final assessment (70%).

### Pricing (edit `src/config/site.ts`)
- Single course: **R499**, lifetime access
- All-Access Pass: **R2,499**, 12 months, every course
- Teams: **R1,999 per seat per year**, minimum 5 seats
- 14-day refund window, applying if less than 25% of the course has been completed

### Course content
Courses live as code in `src/content/courses/<slug>.ts` (schema: `src/content/schema.ts`; catalogue: `src/content/catalog.ts`).
After editing, run `npm run validate:content` to check structure, unique IDs, quiz answer balance and minimum depth.

## Configuration (`.env`)
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | `file:./dev.db` (SQLite). For production use Postgres and change `provider` in `prisma/schema.prisma` |
| `AUTH_SECRET` | Session signing key. **Set a long random value** (`openssl rand -base64 32`) |
| `APP_URL` | Public base URL, used in emails, PayFast callbacks and certificate links |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seeded admin account |
| `PAYMENT_PROVIDER` | `mock` (dev) or `payfast` |
| `PAYFAST_MERCHANT_ID` / `PAYFAST_MERCHANT_KEY` / `PAYFAST_PASSPHRASE` / `PAYFAST_SANDBOX` | PayFast credentials (sandbox first) |
| `RESEND_API_KEY` / `EMAIL_FROM` | Real email via resend.com. If empty, emails (receipts, invites, password resets) print in the terminal |

## Testing PayFast locally
PayFast must be able to reach your payment notification (ITN) URL, and `localhost` isn't reachable from the internet. To test:
1. Create a free sandbox account at https://sandbox.payfast.co.za and copy the merchant ID, key and passphrase into `.env`.
2. Set `PAYMENT_PROVIDER="payfast"` and `PAYFAST_SANDBOX="true"`.
3. Expose the app with a tunnel (e.g. `cloudflared tunnel --url http://localhost:4329` or ngrok) and set `APP_URL` to the tunnel URL.
4. Buy something. PayFast redirects back, and the ITN at `/api/payments/payfast/itn` grants access.

Offline signature/ITN checks: `npx tsx --conditions=react-server scripts/test-payfast.ts`.

## Before taking real money (launch checklist)
- [ ] Choose the final brand name and domain (one change: `site.name` in `src/config/site.ts`)
- [ ] Have a lawyer review `/legal/terms`, `/legal/privacy` and `/legal/refunds`, and fill in the company registration number, Information Officer and VAT number
- [ ] Set a strong `AUTH_SECRET` and change the admin password
- [ ] Switch to Postgres and deploy (Vercel + Neon, Railway or Render; `Dockerfile` included)
- [ ] Add PayFast live credentials and run one real R5 test transaction
- [ ] Add a Resend API key and verify your sending domain
- [ ] Replace placeholder support/sales emails in `src/config/site.ts`

## Tech
Next.js 15 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS, Prisma (SQLite/Postgres),
jose JWT sessions in httpOnly cookies, bcrypt password hashing, zod validation. Quiz answers are graded on the
server and never sent to the browser before submission. Prices are always computed on the server.

Developer conventions: see `AGENTS.md`.
