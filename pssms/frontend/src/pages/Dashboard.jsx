import { useEffect, useState } from 'react';
import api from '../api/client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#a855f7'];
function Stat({ label, value, accent }) {
  return <div className="card"><div className="text-sm text-slate-500">{label}</div>
    <div className={`text-3xl font-bold ${accent || ''}`}>{value}</div></div>;
}
export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/dashboard/stats').then(r => setS(r.data)); }, []);
  if (!s) return <p>Loading…</p>;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Revenue Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Total Spaces" value={s.total_spaces} />
        <Stat label="Available" value={s.available} accent="text-green-600" />
        <Stat label="Reserved" value={s.reserved} accent="text-amber-600" />
        <Stat label="Sold" value={s.sold} accent="text-brand" />
        <Stat label="Revenue Generated" value={`$${s.revenue.toLocaleString()}`} />
        <Stat label="Occupancy" value={`${s.occupancy}%`} />
        <Stat label="Monthly Sales" value={s.monthly.at(-1)?.sales || 0} />
        <Stat label="Categories" value={s.by_category.length} />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold mb-3">Monthly Sales Value</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={s.monthly}><XAxis dataKey="month" /><YAxis /><Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2 className="font-semibold mb-3">Spaces by Category</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart><Pie data={s.by_category} dataKey="count" nameKey="category" outerRadius={90} label>
              {s.by_category.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Legend /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <h2 className="font-semibold mb-3">Sales Performance (by Agent)</h2>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th className="py-2">Agent</th><th>Sales</th><th>Value</th></tr></thead>
          <tbody>{s.agent_performance.map((a, i) => <tr key={i} className="border-t">
            <td className="py-2">{a.agent}</td><td>{a.sales}</td><td>${Number(a.value).toLocaleString()}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
