import { useEffect, useState } from 'react';
import { dashboardApi } from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faUserCheck, faUserShield, faClockRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [acts, setActs] = useState([]);

  useEffect(() => {
    dashboardApi.stats().then(setStats).catch(() => {});
    dashboardApi.activities().then((d) => setActs(d.data)).catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Users',    value: stats?.totalUsers ?? '—',    icon: faUsers,         color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Users',   value: stats?.activeUsers ?? '—',   icon: faUserCheck,     color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Roles',          value: stats?.totalRoles ?? '—',    icon: faUserShield,    color: 'bg-amber-50 text-amber-600' },
    { label: 'Activities',     value: stats?.totalActivities ?? '—', icon: faClockRotateLeft, color: 'bg-rose-50 text-rose-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview of your application</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5 flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${c.color}`}>
              <FontAwesomeIcon icon={c.icon} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{c.value}</div>
              <div className="text-sm text-slate-500">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">New users (last 7 days)</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={stats?.chart || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis allowDecimals={false} stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#2756e0" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Recent Activity</h2>
          <ul className="space-y-3">
            {acts.length === 0 && <li className="text-sm text-slate-500">No activity yet</li>}
            {acts.map((a) => (
              <li key={a.id} className="text-sm">
                <div className="font-medium text-slate-700 dark:text-slate-200">{a.user_name || 'System'}</div>
                <div className="text-slate-500">{a.action} {a.entity ? `· ${a.entity}` : ''}</div>
                <div className="text-xs text-slate-400">{new Date(a.created_at).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
