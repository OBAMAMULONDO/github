const tones = {
  emerald: 'from-emerald-500/15 to-emerald-500/0 text-emerald-700',
  indigo:  'from-indigo-500/15 to-indigo-500/0 text-indigo-700',
  rose:    'from-rose-500/15 to-rose-500/0 text-rose-700',
};
export default function MetricCard({ icon, label, value, sub, tone='emerald' }) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-gradient-to-br ${tones[tone]} bg-white p-5`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600">{label}</span>
        <span className="w-9 h-9 grid place-items-center rounded-lg bg-white">{icon}</span>
      </div>
      <div className="mt-3 text-2xl font-bold text-slate-900">{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  );
}
