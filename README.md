# AI-powered Code Review Playground

Starter scaffold for an AI-powered code review playground built with Next.js, TypeScript, tRPC, Prisma, and NextAuth (GitHub OAuth).

Features
- Next.js frontend with a page to paste diffs or PR URLs
- tRPC API routes for review processing
- Prisma schema (SQLite for local dev, PostgreSQL for production)
- NextAuth GitHub OAuth sign-in
- OpenAI integration for generating code review comments

Quickstart

1. Copy .env.example -> .env and fill in values for GITHUB_ID, GITHUB_SECRET, OPENAI_API_KEY
2. npm install
3. npx prisma migrate dev --name init
4. npm run dev

Files
- pages/ - Next.js pages
- src/server/ - tRPC and API server code
- prisma/schema.prisma - Prisma schema

License: MIT
