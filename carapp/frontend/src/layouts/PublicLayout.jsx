import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, LogIn, UserPlus, LogOut, LayoutDashboard, User, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function PublicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-800">
            <Car className="text-brand-600" /> DriveGo
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'text-brand-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}>Home</NavLink>
            <NavLink to="/vehicles" className={({ isActive }) => isActive ? 'text-brand-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}>Vehicles</NavLink>
            {user && <NavLink to="/bookings" className={({ isActive }) => isActive ? 'text-brand-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}>My Bookings</NavLink>}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {!user && (
              <>
                <Link to="/login" className="btn-secondary"><LogIn className="w-4 h-4"/>Login</Link>
                <Link to="/register" className="btn-primary"><UserPlus className="w-4 h-4"/>Sign up</Link>
              </>
            )}
            {user && (
              <>
                {(user.role === 'admin' || user.role === 'manager') && (
                  <Link to="/admin" className="btn-secondary"><LayoutDashboard className="w-4 h-4"/>Admin</Link>
                )}
                <Link to="/bookings" className="btn-secondary hidden sm:inline-flex"><Calendar className="w-4 h-4"/>Bookings</Link>
                <Link to="/profile" className="btn-secondary"><User className="w-4 h-4"/>{user.name.split(' ')[0]}</Link>
                <button className="btn-secondary" onClick={() => { logout(); navigate('/'); }}><LogOut className="w-4 h-4"/></button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="bg-slate-900 text-slate-300 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-sm flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} DriveGo — Car rental made easy.</div>
          <div className="opacity-70">Drive smart. Drive safe.</div>
        </div>
      </footer>
    </div>
  );
}
