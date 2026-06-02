import { useEffect, useState } from 'react';
import api from '../services/api';
import { socket } from '../services/socket';
import { useAuth } from '../context/AuthContext';

const Stat = ({ label, value, color }) => (
  <div className="bg-white dark:bg-slate-800 rounded shadow p-4">
    <div className="text-sm text-slate-500">{label}</div>
    <div className={`text-3xl font-bold ${color}`}>{value ?? '—'}</div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const isStaff = user && ['admin','parking_manager'].includes(user.role);

  const load = async () => {
    if (!isStaff) return;
    try { const { data } = await api.get('/analytics/dashboard'); setStats(data); }
    catch {}
  };
  useEffect(() => {
    load();
    socket.on('slot:update', load);
    return () => socket.off('slot:update', load);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
      {isStaff && stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Stat label="Available" value={stats.slots?.available} color="text-green-500"/>
          <Stat label="Occupied"  value={stats.slots?.occupied}  color="text-red-500"/>
          <Stat label="Reserved"  value={stats.slots?.reserved}  color="text-yellow-500"/>
          <Stat label="Active Reservations" value={stats.activeReservations}/>
          <Stat label="Total Slots" value={stats.slots?.total}/>
          <Stat label="Revenue" value={`$${(+stats.revenue).toFixed(2)}`} color="text-blue-500"/>
        </div>
      )}
      <p className="text-slate-500">
        Use the <b>Slots</b> page to view live availability and reserve spaces.
      </p>
    </div>
  );
}
