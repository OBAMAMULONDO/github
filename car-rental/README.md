# 🚗 Car Rental Booking & Reservation Platform

Production-ready full-stack car rental platform built with **React + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend).

## ✨ Features

### Core
- Vehicle catalog with categories, images, pricing
- Real-time availability tracking
- Instant booking + reservation workflow
- Rental management (pickup, return, extend)
- Driver management & document uploads
- Customer accounts (JWT auth)
- Online payments (Stripe integration ready)
- PDF rental agreements & invoices
- Insurance, maintenance & damage records
- Vehicle GPS location tracking
- Booking calendar

### Customer
- Search + advanced filters (type, price, transmission, seats, location)
- Vehicle detail pages with image galleries
- Document upload (license, ID)
- Book / cancel / view history
- Download invoices (PDF)

### Admin
- Fleet management (CRUD)
- Vehicle categories & dynamic pricing
- Booking approvals
- Customer management & RBAC
- Reports & analytics (revenue, utilization, monthly bookings)
- Export to CSV / PDF

## 🛠 Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite, Tailwind CSS, React Router, Axios, Recharts, date-fns |
| Backend  | Node.js, Express, MongoDB (Mongoose), JWT, Multer, PDFKit, Nodemailer |
| Auth     | JWT + RBAC (`customer`, `admin`, `manager`) |
| Payments | Stripe (server + client SDK) |
| DevOps   | Docker, docker-compose, Nginx (prod) |

## 📁 Structure

```
car-rental/
├── backend/          # Express API
├── frontend/         # React + Vite SPA
├── docs/             # API + deployment docs
├── docker/           # Dockerfiles + nginx config
├── scripts/          # Seed scripts
└── docker-compose.yml
```

## 🚀 Quick Start

### With Docker
```bash
docker-compose up --build
```
Frontend → http://localhost:5173 · API → http://localhost:5000 · Mongo → :27017

### Manual
```bash
# Backend
cd backend && npm install && cp .env.example .env && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

### Seed demo data
```bash
cd backend && npm run seed
```

## 🔑 Demo credentials
- Admin:    `admin@rental.com` / `Admin@123`
- Customer: `john@example.com` / `User@123`

## 📚 Docs
- [API Reference](docs/API.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Database Schema](docs/SCHEMA.md)

## 📄 License
MIT
