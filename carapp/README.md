# DriveGo — Car Rental Booking & Reservation Platform

Production-ready MERN stack platform for browsing, reserving, renting, and managing vehicles online.

## Stack
- **Frontend:** React 18 + Vite, Tailwind CSS, React Router, Axios, React Hook Form,
  React Toastify, Recharts, Lucide React, date-fns
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Multer, Helmet,
  CORS, express-rate-limit, PDFKit (invoices), json2csv (exports), Nodemailer (notifications)
- **Payments:** Stripe (test mode by default; toggleable)

## Project Structure
```
.
├── backend/
│   ├── config/         # db, env
│   ├── controllers/    # request handlers
│   ├── middleware/     # auth, RBAC, upload, errors
│   ├── models/         # Mongoose schemas
│   ├── routes/         # /api/* routers
│   ├── services/       # pdf, email, payments
│   ├── utils/
│   ├── validations/    # Joi schemas
│   ├── app.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/        # axios client + endpoints
│   │   ├── components/ # Navbar, Sidebar, DataTable, etc.
│   │   ├── contexts/   # Auth, Theme
│   │   ├── layouts/    # AppLayout (admin), PublicLayout
│   │   ├── pages/      # public + customer + admin pages
│   │   └── routes/     # ProtectedRoute, RoleRoute
│   └── ...
├── postman/collection.json
└── docs/
```

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env       # set MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY (optional)
npm install
npm run seed               # seeds admin, sample vehicles, categories
npm run dev                # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

### Default Logins (after `npm run seed`)
| Role     | Email                  | Password   |
|----------|------------------------|------------|
| Admin    | admin@drivego.com      | Admin@123  |
| Manager  | manager@drivego.com    | Admin@123  |
| Customer | customer@drivego.com   | Admin@123  |

## Features Implemented
- JWT auth + RBAC (`admin`, `manager`, `customer`)
- Fleet & category management, pricing rules
- Vehicle search with advanced filters (category, transmission, fuel, seats, price, dates)
- Availability checking against overlapping bookings
- Instant booking + admin approval workflow
- Stripe checkout (test mode) + offline-cash fallback
- Rental agreements, damage reports, maintenance records, insurance tracking
- Driver assignment, GPS location field per vehicle
- PDF invoice generation (PDFKit)
- CSV exports (bookings, revenue, vehicles)
- Dashboard analytics: active rentals, available vehicles, revenue, monthly bookings,
  fleet utilization, customer analytics — with Recharts
- Document upload (driver's license, ID) via Multer
- Email + in-app notifications
- Responsive UI (mobile, tablet, desktop)

## Deployment

### Backend
- Render / Railway / Fly.io. Build: `npm install`. Start: `npm start`.
- Configure env vars from `.env.example`.
- MongoDB Atlas recommended.

### Frontend
- Vercel / Netlify. Build: `npm run build`. Output: `dist/`.
- Set `VITE_API_URL` to your deployed backend.

See `docs/API.md` and `postman/collection.json` for the full REST API.
