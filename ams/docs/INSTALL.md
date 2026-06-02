# Installation Guide

## Prerequisites
- Node.js >= 18
- MySQL >= 8
- npm

## 1. Database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

## 2. Backend
```bash
cd backend
cp .env.example .env  # edit DB credentials and JWT secret
npm install
npm run dev   # http://localhost:4000
```

## 3. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev   # http://localhost:5173
```

## 4. CLI
```bash
cd cli
npm install
npm link
inventory --help
```

## Default credentials
- email: `admin@example.com`
- password: `Admin@12345`
