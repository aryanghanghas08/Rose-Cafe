# Rose Cafe — Next.js + NextAuth + Prisma starter

Features
- Next.js (pages) frontend + API routes
- NextAuth credentials provider (email + password)
- Prisma with PostgreSQL
- Role-based protection: ADMIN and USER
- Tailwind CSS for quick UI

Getting started (local)
1. Copy files into a folder and run:
   npm install

2. Create a .env file from .env.example and set DATABASE_URL/NEXTAUTH_SECRET.

3. Generate Prisma client and run migration:
   npx prisma generate
   npx prisma migrate dev --name init

4. Seed admin user:
   node prisma/seed.js
   (This creates admin@rose.cafe with password `adminpassword` — change it)

5. Run dev server:
   npm run dev
   Open http://localhost:3000

Notes
- Admin portal is at /admin (server-side checks redirect non-admins)
- User dashboard is at /dashboard
- Sign up at /auth/signup, sign in at /auth/signin

Deployment
- Host on Vercel; use a managed Postgres provider (Supabase / Railway / Render).
- Set DATABASE_URL and NEXTAUTH_SECRET as environment variables in production.
