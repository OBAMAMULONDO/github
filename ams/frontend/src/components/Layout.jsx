import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const NAV = [
  ['/', 'Dashboard'], ['/assets','Assets'], ['/scan','Scan'],
  ['/categories','Categories'], ['/departments','Departments'],
  ['/locations','Locations'], ['/users','Users'],
  ['/reports','Reports'], ['/audit','Audit Logs']
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 hidden md:block">
        <div className="p-6 text-xl font-bold text-brand-600">AssetTrack</div>
        <nav className="px-3 space-y-1">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to==='/'}
              className={({isActive}) => `block px-3 py-2 rounded-lg text-sm ${isActive?'bg-brand-600 text-white':'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6">
          <div className="text-sm text-slate-500">Welcome, {user?.full_name}</div>
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="btn-ghost text-sm">{dark?'☀️ Light':'🌙 Dark'}</button>
            <button onClick={() => { logout(); nav('/login'); }} className="btn-ghost text-sm">Logout</button>
          </div>
        </header>
        <div className="p-6 flex-1 overflow-auto"><Outlet /></div>
      </main>
    </div>
  );
}
