# API Reference

Base URL: `http://localhost:5000/api`

All protected routes require `Authorization: Bearer <JWT>`.

## Auth
| Method | Path | Body | Auth |
|---|---|---|---|
| POST | `/auth/register` | `{name,email,password,phone}` | – |
| POST | `/auth/login` | `{email,password}` | – |
| GET  | `/auth/me` | – | ✅ |

## Vehicles
| Method | Path | Notes |
|---|---|---|
| GET | `/vehicles` | Query: `q, category, transmission, minPrice, maxPrice, seats, city, page, limit` |
| GET | `/vehicles/:id` | Public |
| GET | `/vehicles/:id/availability?pickupDate=&returnDate=` | Public |
| POST | `/vehicles` | admin/manager |
| PUT | `/vehicles/:id` | admin/manager |
| DELETE | `/vehicles/:id` | admin |

## Bookings
| Method | Path | Notes |
|---|---|---|
| POST | `/bookings` | `{vehicleId, pickupDate, returnDate, pickupLocation?, returnLocation?, insurance?, driverId?}` |
| GET  | `/bookings/me` | Customer's bookings |
| GET  | `/bookings` | admin/manager |
| GET  | `/bookings/:id` | owner / admin |
| PUT  | `/bookings/:id/status` | admin/manager – `{status}` |
| PUT  | `/bookings/:id/cancel` | owner – `{reason?}` |
| GET  | `/bookings/:id/invoice.pdf` | PDF invoice |
| GET  | `/bookings/:id/agreement.pdf` | PDF rental agreement |
| POST | `/bookings/:id/damage` | admin – damage report |

## Payments
- `POST /payments/intent` `{bookingId}` → returns Stripe `clientSecret` (or dev fallback)
- `POST /payments/webhook` Stripe webhook receiver
- `GET  /payments` admin

## Drivers / Maintenance / Reports / Uploads
- `GET/POST/PUT/DELETE /drivers`
- `GET/POST/DELETE /maintenance`
- `GET /reports/dashboard`, `GET /reports/bookings.csv`
- `POST /uploads` (multipart `files[]`)

## Errors
```json
{ "message": "Human-readable error" }
```
