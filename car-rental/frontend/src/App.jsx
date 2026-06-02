import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/customer/Home';
import VehicleList from './pages/customer/VehicleList';
import VehicleDetail from './pages/customer/VehicleDetail';
import MyBookings from './pages/customer/MyBookings';
import Profile from './pages/customer/Profile';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import FleetManagement from './pages/admin/FleetManagement';
import BookingsAdmin from './pages/admin/BookingsAdmin';
import CustomersAdmin from './pages/admin/CustomersAdmin';
import DriversAdmin from './pages/admin/DriversAdmin';
import MaintenanceAdmin from './pages/admin/MaintenanceAdmin';
import { useAuth } from './context/AuthContext';

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && !role.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<VehicleList />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
          <Route path="/profile"  element={<PrivateRoute><Profile /></PrivateRoute>} />

          <Route path="/admin" element={<PrivateRoute role={['admin','manager']}><AdminLayout /></PrivateRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="fleet" element={<FleetManagement />} />
            <Route path="bookings" element={<BookingsAdmin />} />
            <Route path="customers" element={<CustomersAdmin />} />
            <Route path="drivers" element={<DriversAdmin />} />
            <Route path="maintenance" element={<MaintenanceAdmin />} />
          </Route>

          <Route path="*" element={<div className="p-16 text-center text-slate-500">404 – Not found</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
