import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-brand-700">
          <Car /> CarRental
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-700">
          <NavLink to="/" end className={({isActive}) => isActive ? 'text-brand-700' : ''}>Home</NavLink>
          <NavLink to="/vehicles" className={({isActive}) => isActive ? 'text-brand-700' : ''}>Vehicles</NavLink>
          {user && <NavLink to="/bookings" className={({isActive}) => isActive ? 'text-brand-700' : ''}>My Bookings</NavLink>}
          {user && ['admin','manager'].includes(user.role) && (
            <NavLink to="/admin" className="flex items-center gap-1 text-brand-700"><LayoutDashboard size={16}/>Admin</NavLink>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-2 text-sm"><User size={18}/>{user.name}</Link>
              <button onClick={() => { logout(); nav('/'); }} className="btn-outline !py-1.5"><LogOut size={16}/>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="btn-primary !py-1.5">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
