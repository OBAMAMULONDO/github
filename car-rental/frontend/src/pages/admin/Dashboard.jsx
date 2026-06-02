import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Car, CalendarCheck, DollarSign, Users, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Stat = ({icon:Icon, label, value, color}) => (
  <div className="card p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}><Icon className="text-white" size={20}/></div>
    </div>
  </div>
);

export default function Dashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/reports/dashboard').then(r => setD(r.data)); }, []);
  if (!d) return <p>Loading...</p>;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={CalendarCheck} label="Active Rentals"     value={d.activeRentals}      color="bg-blue-500"/>
        <Stat icon={Car}           label="Available Vehicles" value={d.availableVehicles}  color="bg-emerald-500"/>
        <Stat icon={DollarSign}    label="Revenue"            value={`$${d.revenue.toFixed(0)}`} color="bg-brand-600"/>
        <Stat icon={Users}         label="Customers"          value={d.customers}          color="bg-violet-500"/>
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-semibold mb-3">Monthly Bookings</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={d.monthsChart}>
              <XAxis dataKey="month"/><YAxis/><Tooltip/>
              <Bar dataKey="bookings" fill="#14b8a6" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-3">Fleet Utilization</h3>
          <div className="text-center py-6">
            <div className="text-5xl font-bold text-brand-700">{d.utilization}%</div>
            <p className="text-slate-500 mt-2 flex items-center justify-center gap-1"><TrendingUp size={16}/> vehicles on the road</p>
          </div>
          <p className="text-sm text-slate-600">Active: <b>{d.activeRentals}</b> / Total: <b>{d.totalVehicles}</b></p>
        </div>
      </div>
      <a className="btn-outline" href="/api/reports/bookings.csv" target="_blank" rel="noreferrer">Export bookings (CSV)</a>
    </div>
  );
}
