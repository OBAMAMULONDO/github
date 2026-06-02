# REST API

Base URL: `/api`. All routes except `/auth/*` require `Authorization: Bearer <JWT>`.

## Auth
- `POST /auth/register` { full_name, email, password, role }
- `POST /auth/login` { email, password } → { user, access, refresh }
- `POST /auth/refresh` { token } → { access }
- `GET  /auth/me`
- `POST /auth/logout`
- `POST /auth/forgot-password` { email }
- `POST /auth/reset-password` { token, password }

## Assets
- `GET    /assets?q=&status=&category_id=&department_id=&location_id=&from=&to=`
- `GET    /assets/:id`
- `GET    /assets/barcode/:barcode`
- `POST   /assets` (multipart, field `image`)
- `PUT    /assets/:id`
- `DELETE /assets/:id`
- `POST   /assets/bulk-import` { assets: [...] }
- `GET    /assets/export` → CSV

## Barcode
- `GET  /barcode/png/:code` → PNG
- `GET  /barcode/pdf/:code` → PDF
- `POST /barcode/pdf` { codes: [...] } → PDF
- `POST /barcode/bulk` { count, prefix } → { codes }
- `POST /barcode/scan` { barcode, device_info }

## CRUD resources (same shape)
`/users`, `/departments`, `/locations`, `/categories`, `/assignments`, `/movements`, `/maintenance`, `/scans`, `/audit`

## Dashboard / Reports
- `GET /dashboard/summary`
- `GET /reports/inventory-summary`
- `GET /reports/valuation`
- `GET /reports/export-pdf`
