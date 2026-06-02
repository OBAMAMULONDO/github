import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Car, CalendarCheck, Users, IdCard, Wrench } from 'lucide-react';

const items = [
  { to: '/admin',            end: true, icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/fleet',      icon: Car,             label: 'Fleet' },
  { to: '/admin/bookings',   icon: CalendarCheck,   label: 'Bookings' },
  { to: '/admin/customers',  icon: Users,           label: 'Customers' },
  { to: '/admin/drivers',    icon: IdCard,          label: 'Drivers' },
  { to: '/admin/maintenance',icon: Wrench,          label: 'Maintenance' },
];

export default function AdminLayout() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid lg:grid-cols-[220px_1fr] gap-6">
      <aside className="card p-3 h-fit">
        <nav className="space-y-1">
          {items.map(({to,end,icon:Icon,label}) => (
            <NavLink key={to} to={to} end={end}
              className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${isActive?'bg-brand-50 text-brand-700 font-medium':'text-slate-700 hover:bg-slate-100'}`}>
              <Icon size={16}/>{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section><Outlet/></section>
    </div>
  );
}
