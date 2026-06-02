import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGaugeHigh, faUsers, faClockRotateLeft, faGear, faUser, faXmark, faCubes, faFilePdf,
} from '@fortawesome/free-solid-svg-icons';

const items = [
  { to: '/dashboard',  label: 'Dashboard',   icon: faGaugeHigh },
  { to: '/users',      label: 'Users',       icon: faUsers },
  { to: '/activities', label: 'Activity Logs', icon: faClockRotateLeft },
  { to: '/reports',    label: 'Reports',     icon: faFilePdf },
  { to: '/profile',    label: 'Profile',     icon: faUser },
  { to: '/settings',   label: 'Settings',    icon: faGear },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 bg-black/40 lg:hidden z-30" />}
      <aside className={`fixed top-0 left-0 z-40 h-full w-64 bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700 transform transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
            <FontAwesomeIcon icon={faCubes} className="text-brand-600" />
            <span>CRUD Admin</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-500">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700'
                }`
              }
            >
              <FontAwesomeIcon icon={it.icon} className="w-4" />
              <span>{it.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
