# Backend — API Reference

Base URL: `http://localhost:5000/api`

## Auth
| Method | Path                       | Auth | Body |
|--------|----------------------------|------|------|
| POST   | `/auth/register`           | —    | `{ name, email, password }` |
| POST   | `/auth/login`              | —    | `{ email, password, remember? }` |
| POST   | `/auth/logout`             | JWT  | — |
| GET    | `/auth/me`                 | JWT  | — |
| POST   | `/auth/forgot-password`    | —    | `{ email }` |
| POST   | `/auth/reset-password`     | —    | `{ token, password }` |
| POST   | `/auth/change-password`    | JWT  | `{ currentPassword, newPassword }` |

## Users (JWT required)
| Method | Path             | Roles | Notes |
|--------|------------------|-------|-------|
| GET    | `/users`         | any   | `?page=&limit=&search=&status=&role_id=` |
| GET    | `/users/:id`     | any   | |
| POST   | `/users`         | admin, manager | multipart `avatar` optional |
| PUT    | `/users/:id`     | admin, manager | multipart `avatar` optional |
| DELETE | `/users/:id`     | admin | `?soft=false` for hard delete |
| DELETE | `/users/bulk`    | admin | `{ ids: [1,2,3] }` |

## Dashboard
- `GET /dashboard/stats`
- `GET /dashboard/activities`

## Activities
- `GET /activities` (admin, manager)
