import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const COLORS = ['#2563eb','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4'];

export default function Dashboard() {
  const { data } = useQuery({ queryKey:['summary'], queryFn: () => api.get('/dashboard/summary').then(r=>r.data) });
  if (!data) return <div>Loading…</div>;
  const cards = [
    ['Total Assets', data.total],
    ['Categories', data.byCategory.length],
    ['Departments', data.byDept.length],
    ['Locations', data.byLoc.length],
  ];
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {cards.map(([l,v]) => (
          <div key={l} className="card">
            <div className="text-sm text-slate-500">{l}</div>
            <div className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{v}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white">Asset Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data.byStatus} dataKey="c" nameKey="status" outerRadius={90} label>
                {data.byStatus.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white">Monthly Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[...data.monthly].reverse()}>
              <XAxis dataKey="m" /><YAxis /><Tooltip />
              <Bar dataKey="c" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-3 text-slate-900 dark:text-white">Recent Scans</h3>
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {data.recentScans.map(s => (
            <li key={s.id} className="py-2 text-sm flex justify-between">
              <span>{s.asset_name}</span><span className="text-slate-500">{new Date(s.scan_time).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
