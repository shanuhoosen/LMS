# Acumen Academy: engineering conventions

Stack: Next.js 15 App Router (React 19, Server Components + Server Actions), TypeScript strict,
Tailwind 3 (+typography), Prisma 6 (SQLite dev / Postgres prod), jose JWT cookie sessions, zod.

## Ground rules
- **Do not add npm dependencies.** Everything needed is installed. Ask the lead if truly blocked.
- **Do not edit files you don't own** (see ownership below). Shared files are owned by the lead:
  `prisma/schema.prisma`, `src/lib/{db,auth,access,catalog,email,utils}.ts`, `src/config/site.ts`,
  `src/content/{schema,catalog}.ts`, `src/content/courses/index.ts`, `src/components/ui/index.tsx`,
  `src/app/layout.tsx`, `package.json`, configs. If you need a change there, describe it in your final report.
- Use primitives from `@/components/ui` (Button, ButtonLink, Card, Container, Badge, Input, Label, PageHeader, ProgressBar…).
- Auth: `getCurrentUser()`, `requireUser(returnTo)`, `requireAdmin()`, `createSession(id)`, `destroySession()` from `@/lib/auth`.
- Access: `getAccess(userId)`, `hasCourseAccess(userId, slug)`, `isFreePreviewLesson(m, l)`, `fulfilOrder(orderId)` from `@/lib/access`.
- Catalogue: `listCourses()`, `getCourse(slug)`, `flattenLessons()`, `findLesson()`, `tracks` from `@/lib/catalog`.
- Prices: `pricing` + `formatZar(cents)` from `@/config/site`. Brand name always from `site.name`, never hard-coded.
- Mutations via Server Actions (`"use server"`) or Route Handlers under `src/app/api/**`. Validate input with zod.
- Next 15: `params`, `searchParams`, `cookies()` and `headers()` are async; await them.
- Pages that read the DB/session are dynamic; that's fine.
- South African English spelling (organisation, prioritise, colour). Currency ZAR (R).
- Accessible: labelled inputs, focus states, semantic headings, alt text. Mobile-first responsive.
- Before finishing: `npx tsc --noEmit` must pass and `npx next build` must succeed. Commit your work on your branch.

## Ownership by workstream
- **content-***: only `src/content/courses/<assigned-slug>.ts`.
- **learn**: auth pages (`src/app/(auth)/**`: login, signup, forgot-password, reset-password), `src/app/(app)/**`
  (dashboard, learn player, account, notes), certificates (`src/app/certificates/**`, `src/app/verify/**`),
  `src/app/api/{auth,progress,quiz,notes,certificates}/**`, `src/components/learn/**`, `src/components/auth/**`, `src/lib/learn/**`.
- **marketing**: `src/app/page.tsx`, `src/app/(marketing)/**` (courses catalogue + detail, pricing, teams, about, faq,
  contact, legal), `src/app/{sitemap,robots}.ts`, `src/app/not-found.tsx`, `src/app/opengraph-image.tsx`, `src/components/site/**`,
  `src/components/marketing/**`, `src/app/api/leads/**`, `public/**`.
- **commerce**: `src/app/(commerce)/**` (checkout, order success/cancel), `src/app/(team)/**` (team admin, invites),
  `src/app/invite/**`, `src/app/(admin)/**` (admin dashboard), `src/app/api/{checkout,payments,team,admin}/**`,
  `src/lib/payments/**`, `src/lib/commerce/**`, `src/components/commerce/**`, `src/components/admin/**`, `src/components/team/**`.

## Cross-workstream URL contract (link to these; the owning stream builds them)
| URL | Owner | Purpose |
|---|---|---|
| `/` `/courses` `/courses/[slug]` `/pricing` `/teams` `/about` `/faq` `/contact` `/legal/{terms,privacy,refunds}` | marketing | public site |
| `/login?next=` `/signup?next=` `/forgot-password` `/reset-password?token=` | learn | auth |
| `/dashboard` `/learn/[slug]` `/learn/[slug]/[lessonId]` `/learn/[slug]/quiz/[quizId]` (`final` = final assessment) `/account` | learn | learner app |
| `/certificates/[id]` (printable) `/verify/[id]` (public) | learn | certificates |
| `/checkout?product=course&course=<slug>` · `/checkout?product=all-access` · `/checkout?product=team&seats=N` | commerce | buy |
| `/checkout/success?order=` `/checkout/cancel?order=` | commerce | post-payment |
| `/team` (owner/manager console) · `/invite/[token]` | commerce | teams |
| `/admin/**` | commerce | back office |
