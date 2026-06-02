import { useEffect, useState } from 'react';
import { dashboard, reports } from '../../api';
import { Car, Calendar, Users, DollarSign, Activity, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    dashboard.stats().then(setStats);
    dashboard.recent().then((d) => setRecent(d.data));
  }, []);

  const cards = [
    { label: 'Active Rentals',     value: stats?.activeRentals ?? '—',     icon: Activity,  color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Available Vehicles', value: stats?.availableVehicles ?? '—', icon: Car,       color: 'bg-blue-50 text-blue-600' },
    { label: 'Revenue (paid)',     value: `$${(stats?.revenue || 0).toLocaleString()}`, icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
    { label: 'Monthly Bookings',   value: stats?.monthly?.at(-1)?.bookings ?? 0, icon: Calendar,  color: 'bg-rose-50 text-rose-600' },
    { label: 'Fleet Utilization',  value: `${stats?.fleetUtilization ?? 0}%`,    icon: Activity,  color: 'bg-violet-50 text-violet-600' },
    { label: 'Customers',          value: stats?.totalCustomers ?? '—',          icon: Users,     color: 'bg-sky-50 text-sky-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500">Fleet, bookings, and revenue at a glance.</p>
        </div>
        <div className="flex gap-2">
          <a href={reports.bookingsCsv} className="btn-secondary"><Download className="w-4 h-4"/>Bookings CSV</a>
          <a href={reports.vehiclesCsv} className="btn-secondary"><Download className="w-4 h-4"/>Vehicles CSV</a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5 flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${c.color}`}><c.icon /></div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{c.value}</div>
              <div className="text-sm text-slate-500">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="font-semibold text-slate-800 mb-4">Monthly Revenue</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={stats?.monthly || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#1462d1" strokeWidth={2}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-slate-800 mb-4">Monthly Bookings</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={stats?.monthly || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#94a3b8"/>
                <YAxis allowDecimals={false} stroke="#94a3b8"/>
                <Tooltip />
                <Bar dataKey="bookings" fill="#1f7aec" radius={[6,6,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-slate-800 mb-3">Recent Bookings</h2>
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr><th className="py-2">#</th><th>Customer</th><th>Vehicle</th><th>Dates</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {recent.map((b) => (
              <tr key={b._id} className="border-t border-slate-100">
                <td className="py-2 font-medium">{b.bookingNumber}</td>
                <td>{b.customer?.name}</td>
                <td>{b.vehicle?.name}</td>
                <td>{new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</td>
                <td>${b.totalAmount.toFixed(2)}</td>
                <td className="capitalize">{b.status.replace('_',' ')}</td>
              </tr>
            ))}
            {recent.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-slate-400">No bookings yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
