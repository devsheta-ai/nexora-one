# Nexora One 2.0 — upgrade guide
Stop Next.js with Ctrl+C. From the original D:\nexora-one directory, run:

```powershell
docker compose exec -T db pg_dump -U nexora -d nexora -f /tmp/nexora-v1.sql
docker compose cp db:/tmp/nexora-v1.sql ./nexora-v1.sql
```
Copy the entire original folder to a separate backup location. Keep the SQL dump private. Extract the new archive elsewhere, then copy its contents over the original folder, retaining your existing .env.local. Do not delete the Docker volume or use docker compose down -v. Keep the original directory and Compose project name so the same volume is used.

```powershell
docker compose up -d
npm install
npm test
npm run dev
```
Open localhost:3000 and sign in with your existing account. The server creates profiles and messages tables automatically; existing users, sessions and records are unchanged. Set ADMIN_EMAIL in .env.local to your own registered email if you want the read-only system overview, then restart. Keep API keys private. AI behavior is unchanged from V1 (optional aggregate-only Gemini or local summary).

## Verification
Four original core unit tests passed. Node syntax checks passed for database and API modules. No dependency installation, full Next build, PostgreSQL integration, browser or mobile testing was performed in the generation environment. Run npm run build locally. Test old records, create/edit/delete, workflow creation, two-account private messaging, settings, admin denial for non-admin, PDF and XLSX exports, mobile layout and PWA installation.

## Scope limits
Chat polls every 2.5 seconds, not WebSockets. Workflow preview is a two-node visual rule, not drag-and-drop or multi-step. Admin is read-only counts, not account management. AI remains the original aggregate assistant. Security adds request-size header check and session rotation; no rate limiting, MFA, recovery, audit log or production audit. Profile theme persists locally and in database; cross-device theme restoration is not implemented. PWA retains V1 behavior, no full offline sync. Reports contain record metadata, not full document content. Desktop dock switches modules, not movable windows. No claim of production readiness.
