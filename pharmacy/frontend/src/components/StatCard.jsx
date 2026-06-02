export default function StatCard({ label, value, accent }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className={`text-sm font-semibold ${accent}`}>{label}</div>
      <div className="text-4xl font-bold text-med-ink mt-2">{value}</div>
    </div>
  );
}
