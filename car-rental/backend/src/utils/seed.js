require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Driver = require('../models/Driver');

(async () => {
  await connectDB();
  await Promise.all([User.deleteMany(), Vehicle.deleteMany(), Driver.deleteMany()]);

  await User.create([
    { name: 'Admin', email: 'admin@rental.com', password: 'Admin@123', role: 'admin' },
    { name: 'John Doe', email: 'john@example.com', password: 'User@123', role: 'customer', phone: '+1234567890' },
  ]);

  await Vehicle.insertMany([
    { make:'Toyota', model:'Camry', year:2023, category:'sedan', licensePlate:'ABC-100', transmission:'automatic', fuelType:'petrol', seats:5, pricePerDay:55, status:'available', features:['Bluetooth','Backup Camera','Cruise Control'], location:{city:'New York'} },
    { make:'Honda',  model:'Civic', year:2023, category:'compact', licensePlate:'ABC-101', transmission:'automatic', fuelType:'petrol', seats:5, pricePerDay:45, status:'available', features:['Bluetooth','Apple CarPlay'], location:{city:'New York'} },
    { make:'Tesla',  model:'Model 3', year:2024, category:'luxury', licensePlate:'ABC-102', transmission:'automatic', fuelType:'electric', seats:5, pricePerDay:120, status:'available', features:['Autopilot','Premium Audio'], location:{city:'Los Angeles'} },
    { make:'Ford',   model:'Explorer', year:2022, category:'suv', licensePlate:'ABC-103', transmission:'automatic', fuelType:'petrol', seats:7, pricePerDay:90, status:'available', features:['4WD','3rd Row Seating'], location:{city:'Chicago'} },
    { make:'BMW',    model:'M4', year:2024, category:'sports', licensePlate:'ABC-104', transmission:'automatic', fuelType:'petrol', seats:4, pricePerDay:200, status:'available', features:['Sport Mode','Leather'], location:{city:'Miami'} },
    { make:'Toyota', model:'Sienna', year:2023, category:'van', licensePlate:'ABC-105', transmission:'automatic', fuelType:'hybrid', seats:8, pricePerDay:95, status:'maintenance', features:['Sliding Doors'], location:{city:'Houston'} },
  ]);

  await Driver.insertMany([
    { name:'Mike Driver', phone:'+1111111111', licenseNumber:'DL-2001', experienceYears:8, pricePerDay:40, isAvailable:true },
    { name:'Sara Driver', phone:'+1222222222', licenseNumber:'DL-2002', experienceYears:5, pricePerDay:35, isAvailable:true },
  ]);

  console.log('✅ Seed complete.');
  await mongoose.disconnect();
})();
