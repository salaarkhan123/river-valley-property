# River Valley Property Co.

Website and booking system for an Edmonton property services company: junk removal, moving help, office and turnover cleaning, power washing, lawn care, windows and gutters, garage cleanouts, snow removal and holiday lights.

## What's in it

**Public site**
- Home page, a services comparison page and a page per service (`src/lib/services.ts` holds every service, price, season and booking question).
- Three-step booking form at `/book`. It saves to Postgres, emails the customer and owner (if Resend is set up), and shows a reference like `RV-7K3Q9`.

**Admin** (`/admin`, one owner login)
- Overview: new requests, jobs in the next 7 days, this week's revenue and margin.
- Bookings: search and filter, then open a booking to set status, crew, scheduled date, quoted and final price, labour hours and direct costs.
- Crews: add crews and crew leads, and deactivate them.
- Job numbers: completed jobs by service for a week, 4 weeks or 26 weeks. Shows revenue, hours, labour cost, direct costs and margin, with margins below each service's target in red.

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Drizzle ORM with Postgres, Resend for email, and JWT session cookies (`jose`) with a bcrypt password hash.

## Run it locally

```bash
npm install
cp .env.example .env.local      # fill in the values
npm run hash-password -- "a-long-password"   # paste the output into ADMIN_PASSWORD_HASH
npm run db:migrate              # creates the tables
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/admin.

## Deploy on Vercel

1. Create a Postgres database. Neon, Supabase, Render or Vercel's Postgres integration all work.
2. Import this repo in Vercel.
3. Add the environment variables from `.env.example` in the Vercel project settings. `SESSION_SECRET` should be a long random string (`openssl rand -base64 48`).
4. Run the migration once against the production database: `DATABASE_URL=... npm run db:migrate`.
5. Deploy, then sign in at `/admin`.

## Changing the schema

Edit `src/db/schema.ts`, run `npm run db:generate` to create a migration in `drizzle/`, then `npm run db:migrate`.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types plus TypeScript check |
| `npm run db:generate` | Create a migration from schema changes |
| `npm run db:migrate` | Apply migrations |
| `npm run hash-password -- "pw"` | Make the admin password hash |
