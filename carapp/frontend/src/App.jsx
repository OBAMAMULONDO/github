import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import RoleRoute from './routes/RoleRoute.jsx';

import Home from './pages/Home.jsx';
import Vehicles from './pages/Vehicles.jsx';
import VehicleDetails from './pages/VehicleDetails.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import MyBookings from './pages/MyBookings.jsx';
import BookingDetails from './pages/BookingDetails.jsx';
import Profile from './pages/Profile.jsx';
import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminVehicles from './pages/admin/Vehicles.jsx';
import AdminVehicleForm from './pages/admin/VehicleForm.jsx';
import AdminBookings from './pages/admin/Bookings.jsx';
import AdminCustomers from './pages/admin/Customers.jsx';
import AdminCategories from './pages/admin/Categories.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute><PublicLayout /></ProtectedRoute>}>
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/bookings/:id" element={<BookingDetails />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route element={<ProtectedRoute><RoleRoute roles={['admin','manager']}><AppLayout /></RoleRoute></ProtectedRoute>}>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/vehicles" element={<AdminVehicles />} />
        <Route path="/admin/vehicles/new" element={<AdminVehicleForm />} />
        <Route path="/admin/vehicles/:id/edit" element={<AdminVehicleForm />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
