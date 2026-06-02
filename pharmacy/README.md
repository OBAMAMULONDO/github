# Pharmacy & Medicine Expiry Monitor

Full-stack system to track medicine batches and flag near-expiry / expired stock.

## Stack
- **Frontend:** React (Vite) + TailwindCSS
- **Backend:** Node.js + Express
- **Database:** MySQL

## Project Structure
```
pharmacy-expiry-monitor/
├── backend/          # Express API + cron job
├── frontend/         # React + Vite + Tailwind dashboard
└── database/         # MySQL schema + seed
```

## Setup

### 1. Database
```bash
mysql -u root -p < database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # edit DB credentials
npm install
npm run dev            # http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

## Features
- CRUD medicines and manufacturing batches
- Background job recalculates `DATEDIFF(expiry_date, NOW())` every hour
  - `EXPIRED` if days_remaining < 0
  - `NEAR_EXPIRY` if 0 <= days_remaining <= 90
  - `GOOD` otherwise
- Expiry Countdown Board sorted by closest expiry, color-coded (Red/Orange/Green)
- Batch portal with filter by Generic Name, Brand Name, or Batch Number
