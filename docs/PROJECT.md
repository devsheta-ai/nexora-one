# Project documentation – Nexora One
## Abstract
A modular personal workspace with shared identity, persistent records and an event-driven automation mechanism. The goal is to reduce duplicate data entry by linking applications.
## Functional requirements
FR1 Register, authenticate and sign out. FR2 Create, read, update and delete owned records. FR3 Search across modules. FR4 Track income and expenses. FR5 Store and retrieve small files. FR6 Define event rules and generate linked records atomically. FR7 View statistics and export JSON. FR8 Request a local summary or explicitly opt into Gemini aggregate analysis.
## Nonfunctional requirements
Responsive interface, per-user authorization, parameterized SQL, password hashing, expiring sessions, input validation and atomic workflow writes. Performance, accessibility and production security require further testing.
## Architecture
Browser/PWA -> Next.js UI -> REST route handler -> PostgreSQL. Optional AI route -> Gemini API. The automation engine evaluates rules on record creation and inserts derived records in the same transaction. Generated records do not recursively trigger rules.
## ER model
users (id PK, email unique, password hash) 1:N sessions (token PK, user_id FK, expires); users 1:N records (id PK, user_id FK, module, data JSONB, created). Module-specific fields are validated in application code.
## DFD level 0
User sends credentials and workspace requests to Nexora One; the system reads/writes PostgreSQL and returns results. With explicit opt-in, aggregate statistics and a question go to Gemini.
## API
POST /api/register, /api/login: email/password. POST /api/logout. GET /api/me. GET /api/records. POST /api/records: module/data. PUT /api/records/:id: data. DELETE /api/records/:id. POST /api/ai: question/external. Session cookie required except registration/login.
## Test plan
Unit tests: wallet validation, totals, workflow mapping, invalid module/rule (passed). Manual tests pending: registration and duplicate email, incorrect password, logout, persistence after restart, CRUD for each module, user isolation, invalid origin, upload limit, automation transaction, AI fallback/provider, mobile layout, installation and offline message.
## Future scope
Object storage, normalized domain tables, collaborative editing, real-time chat, scheduling, notifications, admin roles, stronger security controls and automated end-to-end tests.
