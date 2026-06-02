import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
const nav = [
  { to: '/', label: 'Dashboard' },
  { to: '/map', label: 'Parking Map' },
  { to: '/spaces', label: 'Spaces' },
  { to: '/customers', label: 'Customers' },
  { to: '/sales', label: 'Sales' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/payments', label: 'Payments' },
  { to: '/reports', label: 'Reports' },
  { to: '/audit', label: 'Audit Logs' },
];
export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen flex">
      <aside className="w-60 bg-slate-900 text-slate-200 flex flex-col">
        <div className="px-5 py-4 text-xl font-bold text-white">PSSMS</div>
        <nav className="flex-1 px-2 space-y-1">
          {nav.map(n => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}
              className={({ isActive }) => `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-brand text-white' : 'hover:bg-slate-800'}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800 text-sm">
          <div className="font-medium text-white">{user?.full_name}</div>
          <div className="text-slate-400 capitalize">{user?.role?.replace('_',' ')}</div>
          <button onClick={logout} className="mt-2 btn-ghost text-slate-200 border-slate-700 w-full">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto"><Outlet /></main>
    </div>
  );
}
