# API Documentation

Base URL: `http://localhost:5000/api`
Auth: `Authorization: Bearer <JWT>`

## Auth
| Method | Path | Body | Notes |
|---|---|---|---|
| POST | /auth/register | name, email, password, role?, phone? | Public |
| POST | /auth/login    | email, password | Returns `{token,user}` |
| GET  | /auth/me       | – | Current user |

## Slots
| Method | Path | Roles |
|---|---|---|
| GET    | /slots?status=&type=&floor=&q= | any |
| GET    | /slots/:id | any |
| POST   | /slots | admin, parking_manager |
| PUT    | /slots/:id | admin, parking_manager |
| DELETE | /slots/:id | admin |
| POST   | /slots/:id/occupy  | admin, parking_manager, security_officer |
| POST   | /slots/:id/release | admin, parking_manager, security_officer |

## Reservations (auth required)
| Method | Path | Body |
|---|---|---|
| GET  | /reservations            | – (history) |
| GET  | /reservations/active     | – |
| POST | /reservations            | `{slotId?, vehicleId?, autoAssign?, slotType?}` → returns QR |
| POST | /reservations/:id/checkin  | – |
| POST | /reservations/:id/checkout | – returns `{fee}` |
| POST | /reservations/:id/cancel   | – |

## Vehicles
| Method | Path | Body |
|---|---|---|
| GET    | /vehicles | – |
| POST   | /vehicles | plate, make, model, color |
| DELETE | /vehicles/:id | – |

## Analytics (admin, parking_manager)
- GET `/analytics/dashboard` → `{slots:{available,occupied,reserved,total}, activeReservations, revenue}`
- GET `/analytics/revenue`   → daily revenue (last 30 days)
- GET `/analytics/traffic`   → daily reservation count

## Payments
- POST `/payments/intent` `{amount}` → Stripe `clientSecret` (stubbed if no key)

## Audit (admin)
- GET `/audit` → recent audit log entries

## Socket.IO Events
Connect to `ws://localhost:5000`.
| Event | Payload | Direction |
|---|---|---|
| `slot:update`  | `{slotId, status}` | server → clients |
| `slot:created` | slot object        | server → clients |
| `slot:deleted` | `{slotId}`         | server → clients |
