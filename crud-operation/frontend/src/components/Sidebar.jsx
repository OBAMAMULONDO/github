import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGaugeHigh, faUsers, faClockRotateLeft, faGear, faUser, faXmark, faCubes, faFilePdf,
  faChevronLeft, faChevronRight,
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
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 bg-black/40 lg:hidden z-30" />}
      
      <aside className={`
        fixed top-0 left-0 z-40 h-full 
        bg-white border-r border-slate-200 
        transform transition-all duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${collapsed ? 'w-20' : 'w-64'}
      `}>
        {/* Header */}
        <div className={`h-16 flex items-center justify-between px-5 border-b border-slate-200 transition-all duration-300 ${collapsed ? 'justify-center px-2' : ''}`}>
          {!collapsed && (
            <div className="flex items-center gap-2 text-slate-800">
              <FontAwesomeIcon icon={faCubes} className="text-blue-600" />
              <span className="text-sm">CRUD Admin</span>
            </div>
          )}
          {collapsed && (
            <FontAwesomeIcon icon={faCubes} className="text-blue-600 text-lg" />
          )}
          
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="text-slate-400 hover:text-slate-600 transition hidden lg:block"
          >
            <FontAwesomeIcon icon={collapsed ? faChevronRight : faChevronLeft} />
          </button>
          
          <button 
            onClick={onClose} 
            className="lg:hidden text-slate-500"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition duration-200 ${
                  collapsed ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
              title={collapsed ? it.label : ''}
            >
              <FontAwesomeIcon icon={it.icon} className="w-4" />
              {!collapsed && <span>{it.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Optional: Collapse hint at bottom */}
        {!collapsed && (
          <div className="absolute bottom-4 left-3 right-3 p-3 rounded-lg bg-slate-50 text-slate-400 text-xs text-center">
            Click ← to minimize
          </div>
        )}
        {collapsed && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faChevronRight} className="text-slate-400 text-xs" />
            </div>
          </div>
        )}
      </aside>
    </>
  );
}