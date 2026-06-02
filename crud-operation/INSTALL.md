# Installation Guide

## Prerequisites
- Node.js 18+
- MySQL 8+
- npm or yarn

## 1. Database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

## 2. Backend
```bash
cd backend
cp .env.example .env       # set DB_USER, DB_PASSWORD, JWT_SECRET
npm install
npm run seed               # creates admin/manager/user accounts (password: Admin@123)
npm run dev
```
Backend runs on `http://localhost:5000`.

## 3. Frontend
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Default Login
- Email: `admin@example.com`
- Password: `Admin@123`

## Production Build
```bash
cd frontend && npm run build       # output: dist/
cd backend  && NODE_ENV=production npm start
```

Serve `frontend/dist` from any static host (Nginx, Vercel, Netlify) and point
`VITE_API_URL` at your deployed backend.
