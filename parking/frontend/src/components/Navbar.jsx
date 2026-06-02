import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  return (
    <nav className="bg-white dark:bg-slate-800 shadow px-4 py-3 flex flex-wrap gap-3 items-center">
      <Link to="/" className="font-bold text-lg">🅿️ Parking</Link>
      {user && (
        <div className="flex gap-3 flex-1 flex-wrap">
          <Link to="/">Dashboard</Link>
          <Link to="/slots">Slots</Link>
          <Link to="/reservations">Reservations</Link>
          <Link to="/vehicles">Vehicles</Link>
          {(user.role === 'admin' || user.role === 'parking_manager') &&
            <Link to="/analytics">Analytics</Link>}
        </div>
      )}
      <button onClick={toggle} className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
        {dark ? <Sun size={18}/> : <Moon size={18}/>}
      </button>
      {user
        ? <button onClick={() => { logout(); nav('/login'); }}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-red-500 text-white">
            <LogOut size={16}/> {user.email}
          </button>
        : <Link to="/login" className="px-3 py-1.5 rounded bg-blue-600 text-white">Login</Link>}
    </nav>
  );
}
