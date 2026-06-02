# PSSMS REST API Reference

Base URL: `http://localhost:4000/api`
All protected routes require header: `Authorization: Bearer <token>`

## Auth
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| POST | /auth/register | public | Register customer |
| POST | /auth/login | public | Login, returns JWT |
| GET  | /auth/me | any | Current user |

## Users (super_admin)
`GET /users` · `POST /users` · `PATCH /users/:id/status`

## Customers
`GET /customers` · `GET /customers/:id` · `POST /customers` · `PUT /customers/:id` · `DELETE /customers/:id`

## Parking Lots
`GET /lots` · `POST /lots` · `PUT /lots/:id` · `DELETE /lots/:id`

## Spaces
`GET /spaces?lot_id&status&category` · `GET /spaces/:id` · `GET /spaces/:id/qrcode`
`POST /spaces` · `PUT /spaces/:id` · `DELETE /spaces/:id`

## Reservations
`GET /reservations` · `POST /reservations` · `PATCH /reservations/:id/cancel`

## Sales
`GET /sales` · `GET /sales/:id` · `POST /sales`
Body for installment: `{ space_id, customer_id, total_price, payment_plan:"installment", installments:[{due_date,amount}] }`

## Payments
`GET /payments?sale_id` · `POST /payments`

## Contracts
`GET /contracts` · `PATCH /contracts/:id/sign`

## Ownership Transfers
`GET /transfers` · `POST /transfers` · `PATCH /transfers/:id/complete`

## Documents
`GET /documents?entity_type&entity_id` · `POST /documents` (multipart `file`)

## Notifications
`GET /notifications` · `PATCH /notifications/:id/read`

## Audit (super_admin)
`GET /audit`

## Dashboard
`GET /dashboard/stats` — totals, revenue, occupancy, monthly sales, category breakdown, agent performance

## Reports
`GET /reports/sales/pdf` · `GET /reports/sales/excel` · `GET /reports/sales/csv`
