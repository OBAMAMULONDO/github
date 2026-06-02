# Full-Stack CRUD Management System

Modern enterprise CRUD app built with **React + Tailwind CSS + Node.js (Express) + MySQL**.
Includes JWT auth, role-based access, file uploads, dashboard analytics, dark/light mode,
and a clean white modern UI styled with Tailwind and FontAwesome icons.

## Tech Stack
- **Frontend:** React 18, Vite, React Router v6, Axios, Tailwind CSS, React Hook Form,
  React Toastify, FontAwesome, Lucide React, Recharts
- **Backend:** Node.js, Express, MySQL2, JWT, bcrypt, Multer, Helmet, CORS, express-rate-limit
- **Database:** MySQL 8+

## Project Structure
```
.
├── backend/        # Express API
├── frontend/       # React (Vite) app
├── database/       # SQL schema + seed
└── postman/        # API collection
```

## Quick Start

### 1. Database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env       # edit DB creds + JWT_SECRET
npm install
npm run dev                # http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

### Default Admin
- **Email:** `admin@example.com`
- **Password:** `Admin@123`

## Features
- JWT auth (register, login, logout, forgot/reset/change password, remember me)
- Role-based access (admin, manager, user)
- User CRUD with profile image upload (Multer)
- Dashboard: stats cards, recent activity, charts
- Data table: search, filter, pagination, bulk delete, soft delete
- Activity logs, settings, profile management
- Clean white modern theme + dark mode toggle
- Security: Helmet, CORS, rate limiting, bcrypt, SQL injection safe (parameterized queries),
  input validation (Joi), XSS-safe React rendering

## API
See `postman/collection.json` and `backend/README.md` for full endpoint list.

## License
MIT
