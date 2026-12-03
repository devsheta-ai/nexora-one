# V3 incremental patch
Stop Next.js. Back up the source folder and database using the V2 backup instructions. Copy the contents of the patch's nexora-one folder into the existing project, retaining .env.local and the Docker volume. Run npm install, docker compose up -d, npm test, npm run dev. No schema migration is required: folder and task status are additive JSON fields. Rollback by restoring V2 source; V2 does not recognize progress status or folder labels, so restore the database backup if exact rollback is needed.

Implemented: single movable/resizable workspace window, three wallpaper choices, Kanban drag/drop and select, month navigation, image preview and folder labels, basic heading preview, inbox notification list, process-local rate limits, upcoming calendar count in external AI context. Existing V2 reports, messaging, settings, admin and automation retained. No new dependencies.

Not implemented: independent simultaneous windows, full rich-text editor, actual folder hierarchy or secure sharing, WebSocket chat, drag/drop workflow graph, durable audit logs, advanced wallet budgeting, full offline sync, AI access to individual records. AI still requires explicit opt-in and a configured eligible provider account. Rate limits are process-local and not production-grade. 

Testing: seven Node unit tests; no browser, database integration, or production build verification. Test login, existing records, Kanban persistence, calendar navigation, file preview, window movement, reports and automation locally before submission.
