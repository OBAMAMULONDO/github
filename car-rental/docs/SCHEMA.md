# Database Schema (MongoDB)

```
users          { name, email, password, role, phone, licenseNumber, documents[] }
vehicles       { make, model, year, category, licensePlate, pricePerDay, status, location, insurance, ... }
bookings       { bookingNumber, customer→User, vehicle→Vehicle, driver→Driver,
                 pickupDate, returnDate, totalDays, totalAmount, status, paymentStatus,
                 damageReports[], agreementUrl, invoiceUrl }
drivers        { name, phone, licenseNumber, pricePerDay, isAvailable }
maintenance    { vehicle→Vehicle, type, description, cost, date, nextDueDate }
payments       { booking→Booking, customer→User, amount, status, transactionId }
```

Indexes:
- `users.email` unique
- `vehicles.licensePlate` unique, `vehicles.status`, text index on `make/model/description`
- `bookings.bookingNumber` unique, `bookings.customer`, `bookings.vehicle`, `bookings.status`
