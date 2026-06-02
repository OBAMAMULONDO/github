# PSSMS Data Model

Core tables: `users`, `customers`, `parking_lots`, `parking_spaces`, `reservations`, `sales`,
`installments`, `payments`, `contracts`, `ownership_transfers`, `documents`, `notifications`, `audit_logs`.

Key relationships:
- `parking_spaces.lot_id → parking_lots.id`
- `reservations.space_id → parking_spaces.id`, `customer_id → customers.id`
- `sales.space_id → parking_spaces.id`, `customer_id → customers.id`, `agent_id → users.id`
- `installments.sale_id → sales.id`; `payments.sale_id → sales.id`
- `contracts.sale_id → sales.id`

Space lifecycle: `available → reserved → sold` (transfers move ownership between customers).
See `database/schema.sql` for full DDL.
