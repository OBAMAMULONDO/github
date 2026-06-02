# DriveGo API Reference

Base URL: `http://localhost:5000/api`

All non-public endpoints require `Authorization: Bearer <token>`.

## Auth
- `POST /auth/register` — `{ name, email, password, phone? }`
- `POST /auth/login` — `{ email, password }`
- `GET  /auth/me`
- `POST /auth/forgot-password` — `{ email }`
- `POST /auth/reset-password` — `{ token, password }`

## Vehicles (public catalog)
- `GET /vehicles?search=&category=&transmission=&fuelType=&seats=&minPrice=&maxPrice=&city=&pickupDate=&returnDate=&page=&limit=`
- `GET /vehicles/:id`
- `GET /vehicles/:id/availability?pickupDate=&returnDate=`
- `POST /vehicles` (admin, manager) — multipart `images[]`
- `PUT  /vehicles/:id` (admin, manager) — multipart `images[]`
- `DELETE /vehicles/:id` (admin) — soft delete (sets status=inactive)

## Categories
- `GET /categories`
- `POST /categories` (admin, manager)
- `PUT /categories/:id` (admin, manager)
- `DELETE /categories/:id` (admin)

## Bookings
- `POST /bookings` — `{ vehicle, pickupDate, returnDate, paymentMethod, ... }` → returns `{ data, checkoutUrl? }` (stripe URL if STRIPE_SECRET_KEY is set)
- `GET /bookings/me`
- `GET /bookings` (admin, manager) — `?status=&page=&limit=`
- `GET /bookings/:id`
- `PATCH /bookings/:id/status` (admin, manager) — `{ status }`
- `POST /bookings/:id/cancel` — `{ reason }`

## Users
- `POST /users/me/documents` (auth) — multipart `file`, body `name?`, `type?`
- `GET /users` (admin, manager) — `?search=&role=`
- `GET /users/:id` (admin, manager)
- `PUT /users/:id` (admin, manager) — multipart `avatar?`
- `DELETE /users/:id` (admin)

## Dashboard (admin, manager)
- `GET /dashboard/stats`
- `GET /dashboard/recent`

## Fleet (admin, manager)
- `GET /fleet/maintenance/:vehicleId?`
- `POST /fleet/maintenance/:vehicleId`
- `GET /fleet/damage`
- `POST /fleet/damage` — multipart `images[]`

## Notifications (auth)
- `GET /notifications`
- `POST /notifications/read-all`
- `POST /notifications/:id/read`

## Reports
- `GET /reports/bookings.csv` (admin, manager)
- `GET /reports/vehicles.csv` (admin, manager)
- `GET /reports/invoice/:id.pdf` (auth; customer can only fetch their own)
