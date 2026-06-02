import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Slots from './pages/Slots';
import Reservations from './pages/Reservations';
import Vehicles from './pages/Vehicles';
import Analytics from './pages/Analytics';
import { useAuth } from './context/AuthContext';

const Private = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Private><Dashboard /></Private>} />
          <Route path="/slots" element={<Private><Slots /></Private>} />
          <Route path="/reservations" element={<Private><Reservations /></Private>} />
          <Route path="/vehicles" element={<Private><Vehicles /></Private>} />
          <Route path="/analytics" element={<Private><Analytics /></Private>} />
        </Routes>
      </main>
    </div>
  );
}
