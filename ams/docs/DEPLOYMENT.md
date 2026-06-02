# Deployment Guide

## Production build
```bash
# Backend
cd backend && npm ci --production && NODE_ENV=production node src/server.js

# Frontend
cd frontend && npm ci && npm run build  # outputs dist/
```

Serve `frontend/dist` via Nginx and reverse-proxy `/api` to the backend on port 4000.

## Environment
Set strong `JWT_SECRET` and `JWT_REFRESH_SECRET`. Use a managed MySQL (RDS/Cloud SQL).

## Docker (sample)
```
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=secret -p 3306:3306 mysql:8
```

## Process management
Use `pm2` or systemd for the backend. Run a reverse proxy (Nginx/Caddy) with HTTPS.
