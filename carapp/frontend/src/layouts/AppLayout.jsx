import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, Car, Calendar, Users, Tag, LogOut, Home } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

const items = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/vehicles',  label: 'Fleet',     icon: Car },
  { to: '/admin/bookings',  label: 'Bookings',  icon: Calendar },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/categories',label: 'Categories',icon: Tag },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100">
        <div className="h-16 flex items-center px-5 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-800">
            <Car className="text-brand-600" /> DriveGo Admin
          </Link>
        </div>
        <nav className="p-3 space-y-1 flex-1">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`}>
              <it.icon className="w-4 h-4" /> {it.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-100 text-sm">
          <div className="font-medium text-slate-800">{user?.name}</div>
          <div className="text-xs text-slate-500 capitalize">{user?.role}</div>
          <div className="mt-3 flex gap-2">
            <Link to="/" className="btn-secondary flex-1 !py-1.5"><Home className="w-4 h-4"/>Site</Link>
            <button onClick={() => { logout(); navigate('/'); }} className="btn-secondary !py-1.5"><LogOut className="w-4 h-4"/></button>
          </div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 lg:hidden bg-white border-b border-slate-100 flex items-center px-4">
          <Link to="/" className="font-bold text-slate-800 flex items-center gap-2"><Car className="text-brand-600"/>DriveGo Admin</Link>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
