# Nexora One
BCA final-year project prototype: connected personal productivity ecosystem. Next.js App Router, React, PostgreSQL, optional Gemini, mobile PWA.

## Windows setup
1. Install Node.js 22 and Docker Desktop (or install PostgreSQL 16 separately).
2. Extract the ZIP and open PowerShell in the nexora-one folder.
3. Run `Copy-Item .env.example .env.local`.
4. Run `docker compose up -d` (if using local PostgreSQL instead, create a database and change DATABASE_URL).
5. Run `npm install`, then `npm run dev`.
6. Open http://localhost:3000 and create an account with a password of at least 10 characters. Tables are created automatically.
7. Optional: set GEMINI_API_KEY in .env.local and restart the server. Without a key, Intelligence displays a deterministic local summary, not generative AI.
8. Run `npm test` for unit tests; `npm run build` and `npm start` for production-mode testing.

For mobile access deploy behind HTTPS with a PostgreSQL connection and set APP_ORIGIN to the public origin if required by your reverse proxy. Use the browser's Install/Add to Home Screen option if supported. The development database password is for local use only. Do not expose PostgreSQL publicly. Never commit .env.local.

## Demonstration
Create a Flow rule with trigger tasks and target calendar. Create a task with a date. Open Calendar to see the automatically generated event. Create a wallet income and expense, view Insights, search across modules, export workspace JSON. Upload a small file and download it. Sign out and register a second account to check isolation.

## Scope and verification
Four pure logic unit tests passed in the creation environment. npm dependencies were not available in its offline cache, so Next.js build, database integration, browser and PWA installation, and Gemini calls have NOT been verified. This is a runnable-intended source prototype, not a verified production release. No lockfile is supplied; npm install generates one. Review dependencies before deployment.

Implemented in source: account registration/login/logout, hashed passwords and sessions, per-user records, notes, tasks, date-based calendar records, manual finance tracking, plain text documents, small private file uploads, internal automation inbox, one-step event workflows, global search, dashboard statistics, JSON export, optional AI and responsive PWA shell.

Not implemented: external email, multi-user chat, sharing, rich text editing, visual calendar, recurring reminders, scheduled workflows, full offline data sync, admin panel, password reset, email verification, MFA, rate limiting, storage quotas, production audit logging, payment processing, PDF/Excel export, full integration tests. Files are stored as base64 JSON in PostgreSQL (2 MiB each); this is not scalable object storage. Search loads the user's records in memory. No real bank connection. Use synthetic data for demos. Brand uniqueness and university approval are not verified.

## V2 upgrade
See [docs/UPGRADE-V2.md](docs/UPGRADE-V2.md) for backup, migration, verification and limitations.
