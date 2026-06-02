# Deployment Guide

## Option 1 — Docker Compose (recommended)
```bash
cd docker
docker compose up --build -d
```
- Frontend: http://localhost:8080
- Backend:  http://localhost:5000
- MySQL:    localhost:3306

## Option 2 — Manual
### MySQL
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev   # or `npm start` in production (PM2 recommended)
```

### Frontend
```bash
cd frontend
npm install
npm run build
# Serve dist/ via nginx or any static host
```

## Production Notes
- Set strong `JWT_SECRET`, rotate regularly.
- Put backend behind a reverse proxy (nginx) with HTTPS (Let's Encrypt).
- Enable WebSocket upgrades in your proxy:
  ```nginx
  location /socket.io/ {
    proxy_pass http://backend:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
  ```
- Configure SMTP for email notifications.
- Add Twilio credentials to enable SMS (stub by default).
- Add `STRIPE_SECRET_KEY` to activate real payments.
- Use managed MySQL (RDS / Cloud SQL) in production; snapshot daily.
- The reservation expiry cron runs every minute in-process — keep one
  backend instance as the cron leader (or move cron to a worker container).

## Demo Logins (after seeding)
| Role | Email | Password |
|---|---|---|
| Admin | admin@parking.local | password123 |
| Manager | manager@parking.local | password123 |
| Security | security@parking.local | password123 |
| Customer | user@parking.local | password123 |
