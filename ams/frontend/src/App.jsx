import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Assets from './pages/Assets.jsx';
import AssetForm from './pages/AssetForm.jsx';
import Scan from './pages/Scan.jsx';
import Categories from './pages/Categories.jsx';
import Departments from './pages/Departments.jsx';
import Locations from './pages/Locations.jsx';
import Users from './pages/Users.jsx';
import Reports from './pages/Reports.jsx';
import Audit from './pages/Audit.jsx';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8">Loading…</div>;
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Layout /></Protected>}>
        <Route index element={<Dashboard />} />
        <Route path="assets" element={<Assets />} />
        <Route path="assets/new" element={<AssetForm />} />
        <Route path="assets/:id/edit" element={<AssetForm />} />
        <Route path="scan" element={<Scan />} />
        <Route path="categories" element={<Categories />} />
        <Route path="departments" element={<Departments />} />
        <Route path="locations" element={<Locations />} />
        <Route path="users" element={<Users />} />
        <Route path="reports" element={<Reports />} />
        <Route path="audit" element={<Audit />} />
      </Route>
    </Routes>
  );
}
