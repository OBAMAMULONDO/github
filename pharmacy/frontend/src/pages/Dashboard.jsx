import { useEffect, useState } from 'react';
import api from '../api/client';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';

const rowAccent = {
  EXPIRED:     'border-l-4 border-med-danger bg-red-50/50',
  NEAR_EXPIRY: 'border-l-4 border-med-warn  bg-orange-50/50',
  GOOD:        'border-l-4 border-med-safe  bg-green-50/30',
};

export default function Dashboard() {
  const [summary, setSummary] = useState({ GOOD: 0, NEAR_EXPIRY: 0, EXPIRED: 0 });
  const [batches, setBatches] = useState([]);

  const load = async () => {
    const [s, b] = await Promise.all([api.get('/alerts/summary'), api.get('/batches')]);
    setSummary(s.data);
    setBatches(b.data);
  };

  useEffect(() => { load(); }, []);

  const recalc = async () => { await api.post('/jobs/recalc'); load(); };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-med-ink">Expiry Countdown Board</h2>
          <p className="text-slate-500 text-sm">Batches sorted by closest expiry date</p>
        </div>
        <button onClick={recalc}
          className="bg-med-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
          Recalculate Alerts
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="EXPIRED"      value={summary.EXPIRED}     accent="text-med-danger" />
        <StatCard label="NEAR EXPIRY"  value={summary.NEAR_EXPIRY} accent="text-med-warn" />
        <StatCard label="SAFE"         value={summary.GOOD}        accent="text-med-safe" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Medicine</th>
              <th className="px-4 py-3">Batch #</th>
              <th className="px-4 py-3">Expiry Date</th>
              <th className="px-4 py-3">Days Left</th>
              <th className="px-4 py-3 text-right">Qty</th>
            </tr>
          </thead>
          <tbody>
            {batches.map(b => (
              <tr key={b.id} className={`${rowAccent[b.status]} border-b border-slate-100`}>
                <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                <td className="px-4 py-3">
                  <div className="font-semibold">{b.brand_name}</div>
                  <div className="text-xs text-slate-500">{b.generic_name} · {b.dosage_form}</div>
                </td>
                <td className="px-4 py-3 font-mono text-xs">{b.batch_number}</td>
                <td className="px-4 py-3">{b.expiry_date}</td>
                <td className="px-4 py-3 font-semibold">
                  {b.days_remaining < 0 ? `${Math.abs(b.days_remaining)}d ago` : `${b.days_remaining}d`}
                </td>
                <td className="px-4 py-3 text-right">{b.quantity}</td>
              </tr>
            ))}
            {!batches.length && (
              <tr><td colSpan="6" className="px-4 py-8 text-center text-slate-400">No batches yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
