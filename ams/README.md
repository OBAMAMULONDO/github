# Barcode-Driven Asset Inventory Management System

Production-ready full-stack system for tracking physical assets via barcode.

## Stack
- Frontend: React 18 + Vite + Tailwind CSS + React Router + React Query + Axios
- Backend: Node.js + Express + MySQL (mysql2) + JWT + bcrypt
- CLI: Node.js (commander + inquirer + chalk)
- Database: MySQL 8

## Folders
- `frontend/` — React SPA dashboard
- `backend/` — Express REST API
- `database/` — MySQL schema + seed data
- `cli/` — Inventory CLI tool
- `docs/` — API, install, deployment guides

## Quick Start
1. Create the MySQL database and import `database/schema.sql` and `database/seed.sql`.
2. `cd backend && cp .env.example .env` and fill values, then `npm install && npm run dev`.
3. `cd frontend && cp .env.example .env && npm install && npm run dev`.
4. `cd cli && npm install && npm link` then run `inventory --help`.

See `docs/INSTALL.md` and `docs/DEPLOYMENT.md` for details.

## Default Login (after seed)
- Email: `admin@example.com`
- Password: `Admin@12345`
