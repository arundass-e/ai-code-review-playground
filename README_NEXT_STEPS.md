Next steps that were applied:

- Initialized git repository and made initial commit
- Added GitHub Actions CI workflow (.github/workflows/ci.yml)
- Added Docker Compose for Postgres (docker-compose.yml)
- Added tRPC server skeleton: src/server/trpc.ts, src/server/context.ts, src/server/router.ts
- Added review router: src/server/routers/review.ts
- Added tRPC API handler: pages/api/trpc/[trpc].ts
- Added client helper: src/utils/trpc.ts
- Wired tRPC into the app (_app.tsx) and updated index page to use trpc.review.create

How to validate locally:
1. Install dependencies: npm install
2. If using Docker Postgres, run: docker-compose up -d
3. Update .env or .env.local if using Postgres, e.g. DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app
4. npx prisma generate
5. npx prisma migrate dev --name init
6. npm run dev

Notes:
- The tRPC context uses NextAuth's getServerSession; ensure NEXTAUTH_* env vars are set.
- The REST /api/review endpoint is still present — it will continue to work for backwards compatibility.
- The trpc router currently uses untyped ctx inside the review route to avoid a complex type choreography in the starter. It works but can be improved by typing Context in trpc.create and using t.procedure.withContext.
