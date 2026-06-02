# Deployment Guide

## Prerequisites
- Node.js 20+
- MongoDB 7+ (Atlas or self-hosted)
- (Optional) Stripe account, SMTP credentials

## Local with Docker
```bash
docker-compose up --build
```
Services: Mongo `:27017`, API `:5000`, Web `:5173`.

## Manual
```bash
cd backend && npm install && cp .env.example .env && npm run seed && npm run dev
cd frontend && npm install && npm run dev
```

## Production
1. **Backend** – any Node host (Render, Railway, Fly.io, AWS ECS).
   - Set env vars from `.env.example`.
   - Mount/persist `uploads/` (or switch to S3 in `middleware/upload.js`).
   - `npm start`.
2. **Frontend** – build static files: `npm run build` → deploy `dist/` to Vercel, Netlify, S3 + CloudFront.
   - Set `VITE_*` env vars if needed (or configure Nginx proxy as in `frontend/nginx.conf`).
3. **MongoDB** – MongoDB Atlas is recommended (free M0 tier).
4. **HTTPS** – Use a reverse proxy (Nginx/Caddy) with Let's Encrypt.

## Environment variables
See `backend/.env.example`. Required: `JWT_SECRET`, `MONGODB_URI`.

## Stripe
1. Get keys from https://dashboard.stripe.com/test/apikeys
2. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`
3. Configure webhook endpoint → `https://<api>/api/payments/webhook`

## Email (SMTP)
Any provider works (Gmail, SendGrid, AWS SES). Fill the `SMTP_*` env vars.
