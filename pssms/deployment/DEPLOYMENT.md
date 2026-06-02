# Deployment Guide

## Docker (recommended)
```bash
cd deployment
docker compose up --build
```
- Frontend: http://localhost:8080
- API: http://localhost:4000
- MySQL: localhost:3306 (auto-seeded from database/schema.sql)

## Manual / VPS
1. Provision MySQL 8, create DB and run `database/schema.sql`.
2. Backend: set `.env`, `npm install`, run with PM2 (`pm2 start src/server.js --name pssms-api`).
3. Frontend: `npm run build`, serve `dist/` via Nginx; proxy `/api` to the backend.
4. Configure HTTPS (Let's Encrypt) and a strong `JWT_SECRET`.
