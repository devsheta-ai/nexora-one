# V12 incremental preview (not production ready)
Apply over V11. Reconstructed original ZIP and V2–V11 patches in sequence. Only changed/new files included. No schema or dependency changes. Existing account and records are untouched by design; live DB verification pending.

Stop dev server. Back up project and PostgreSQL database (verify compose service and credentials first). Extract ZIP and merge its nexora-one directory into existing project. Run npm test, npm run build, npm run dev. Keep .env.local and Docker volume. Rollback: restore backed-up changed files and remove new files; no migration required.

PDF analysis: upload PDF under existing 2 MB Drive limit; open Intelligence, choose PDF, explicitly consent to sending it to Gemini, click Analyze. Only owned records allowed. MIME and PDF signature checked, not a full PDF validator. Provider support and quota required. No external call tested. Animated dotted background respects reduced-motion preference. Browser appearance not verified.

Actual tests: node --test: 39 passed, 0 failed (35 prior, 4 new). API syntax check passed. npm run build failed: next: not found. Browser, live DB, Gemini, security integration not tested.

Unfinished: WYSIWYG, WebSockets, group chat, branching automation, automatic recurring scheduler, free-position widgets, comprehensive RBAC, offline synchronization. Existing V11 implementations retained. Particle effect is CSS dotted bands, not a simulated particle system. No claim of production readiness.
