require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Vehicle = require('../models/Vehicle');

(async () => {
  await connectDB();
  const hash = await bcrypt.hash('Admin@123', 10);

  await User.deleteMany({ email: { $in: ['admin@drivego.com', 'manager@drivego.com', 'customer@drivego.com'] } });
  const [admin, manager, customer] = await User.create([
    { name: 'Super Admin',  email: 'admin@drivego.com',    passwordHash: hash, role: 'admin' },
    { name: 'Fleet Manager',email: 'manager@drivego.com',  passwordHash: hash, role: 'manager' },
    { name: 'Jane Customer',email: 'customer@drivego.com', passwordHash: hash, role: 'customer' },
  ]);

  const cats = [
    { name: 'Economy',  slug: 'economy',  description: 'Affordable, fuel-efficient.' },
    { name: 'SUV',      slug: 'suv',      description: 'Spacious for family trips.' },
    { name: 'Luxury',   slug: 'luxury',   description: 'Premium driving experience.' },
    { name: 'Electric', slug: 'electric', description: 'Zero-emission rides.' },
  ];
  await Category.deleteMany({});
  const created = await Category.insertMany(cats);
  const byName = Object.fromEntries(created.map((c) => [c.name, c._id]));

  await Vehicle.deleteMany({});
  await Vehicle.insertMany([
    { name: 'Toyota Corolla 2023', make: 'Toyota', model: 'Corolla', year: 2023,
      licensePlate: 'ECO-001', category: byName['Economy'], transmission: 'automatic', fuelType: 'petrol',
      seats: 5, pricePerDay: 45, deposit: 200, location: { city: 'New York', country: 'USA' },
      images: ['https://images.unsplash.com/photo-1549924231-f129b911e442?w=800'],
      features: ['Bluetooth', 'A/C', 'Backup Camera'], status: 'available' },
    { name: 'Honda CR-V 2024', make: 'Honda', model: 'CR-V', year: 2024,
      licensePlate: 'SUV-014', category: byName['SUV'], transmission: 'automatic', fuelType: 'hybrid',
      seats: 7, pricePerDay: 89, deposit: 400, location: { city: 'Los Angeles', country: 'USA' },
      images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'],
      features: ['Roof Rack', 'AWD', 'Apple CarPlay'], status: 'available' },
    { name: 'BMW 5 Series', make: 'BMW', model: '530i', year: 2023,
      licensePlate: 'LUX-007', category: byName['Luxury'], transmission: 'automatic', fuelType: 'petrol',
      seats: 5, pricePerDay: 180, deposit: 1000, location: { city: 'Miami', country: 'USA' },
      images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'],
      features: ['Leather Seats', 'Sunroof', 'Premium Audio'], status: 'available' },
    { name: 'Tesla Model 3', make: 'Tesla', model: 'Model 3', year: 2024,
      licensePlate: 'EV-2024', category: byName['Electric'], transmission: 'automatic', fuelType: 'electric',
      seats: 5, pricePerDay: 120, deposit: 600, location: { city: 'San Francisco', country: 'USA' },
      images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'],
      features: ['Autopilot', 'Fast Charging', 'Glass Roof'], status: 'available' },
  ]);

  console.log('✔ Seed complete');
  console.log('   Admin    → admin@drivego.com / Admin@123');
  console.log('   Manager  → manager@drivego.com / Admin@123');
  console.log('   Customer → customer@drivego.com / Admin@123');
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
