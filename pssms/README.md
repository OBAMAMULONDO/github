# Parking Space Sales Management System (PSSMS)

Enterprise-grade full-stack platform for property developers, parking operators, and real estate
companies to **manage, sell, reserve, and track parking spaces**.

**Stack:** React + Vite + Tailwind CSS (frontend) · Node.js + Express.js (backend) · MySQL (database) · JWT authentication.

## Features
- Interactive parking lot map & availability tracking
- Parking space inventory with categories (VIP, Standard, Premium, EV Charging)
- Sales, reservations, installment plans & payment tracking
- Customer management & customer/admin portals
- Digital contracts, ownership transfers, QR code generation, document uploads
- Revenue dashboard, sales analytics & occupancy reports
- Audit logs, notifications, PDF reports, Excel & CSV exports
- Role-based access: Super Admin, Sales Agent, Property Manager, Customer

## Project Structure
```
pssms/
├── backend/      Express REST API (controllers, routes, JWT, reports)
├── frontend/     React SPA (Vite + Tailwind + Recharts)
├── database/     MySQL schema + seed data
├── docs/         API reference & data model
└── deployment/   Docker Compose & Nginx setup
```

## Quick Start

### 1. Database
```bash
mysql -u root -p < database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env      # set DB credentials & JWT_SECRET
npm install
npm run migrate           # optional: load schema via Node
npm run dev               # http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

### Demo credentials
| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@pssms.com | Admin@123 |
| Sales Agent | agent@pssms.com | Admin@123 |
| Property Manager | manager@pssms.com | Admin@123 |

> Seeded password hashes correspond to `Admin@123`. If login fails, regenerate hashes with bcrypt
> or register a new user via `POST /api/auth/register`.

### Docker
```bash
cd deployment
docker compose up --build
```

See `docs/API.md` for the full REST API reference.
