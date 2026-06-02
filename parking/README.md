# Real-Time Parking Slots Monitor & Reservation System

Full-stack app: **React + Tailwind** (frontend), **Node.js + Express + Socket.IO** (backend), **MySQL** (database).

## Features
- Real-time slot monitoring via Socket.IO
- Slot reservation with countdown timer & auto-expiry
- QR-based parking entry
- Vehicle registration, automated slot assignment
- Parking duration tracking & fee calculator
- Booking history, audit logging
- Notifications (email + SMS-ready)
- Dashboard analytics (available / occupied / reserved / revenue / traffic)
- Roles: Admin, Parking Manager, Security Officer, Customer
- Dark mode, mobile-friendly UI
- Payment gateway integration ready (Stripe)

## Quick Start

### 1. Database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # set DB creds, JWT secret
npm install
npm run dev            # http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

### 4. Docker (all-in-one)
```bash
docker compose -f docker/docker-compose.yml up --build
```

See `docs/API.md` and `docs/DEPLOYMENT.md` for full details.
