# Retail Inventory Tracking Portal

POS-optimized inventory + checkout portal.
**Stack:** React (Vite) + TailwindCSS · Node.js (Express) · MySQL

## Setup

### 1. Database
```bash
mysql -u root -p < backend/database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # set DB creds
npm install
npm run dev            # http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

## API

| Method | Route | Description |
|---|---|---|
| GET    | /api/products              | List all products |
| GET    | /api/products/search?q=    | Search by name / SKU / barcode |
| POST   | /api/products              | Create product |
| PUT    | /api/products/:id          | Update product |
| DELETE | /api/products/:id          | Delete product |
| POST   | /api/sales/checkout        | Atomic checkout — logs transaction & decrements stock |
| GET    | /api/sales                 | List transactions |
| GET    | /api/dashboard/metrics     | Daily sales volume, profit margin, OOS count |
| GET    | /api/dashboard/profit-by-product | Profit breakdown per product |

## Checkout payload
```json
{
  "payment_method": "CASH",
  "items": [{ "product_id": 1, "quantity": 2 }]
}
```

Wrapped in a SQL transaction with row locking — rolls back on insufficient stock.
