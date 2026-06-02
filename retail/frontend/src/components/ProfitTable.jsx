import { money, pct } from '../lib/format';

export default function ProfitTable({ rows }) {
  const max = Math.max(1, ...rows.map(r => Number(r.profit)));
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
          <tr>
            <th className="text-left px-4 py-3">Product</th>
            <th className="text-right px-4 py-3">Units</th>
            <th className="text-right px-4 py-3">Revenue</th>
            <th className="text-right px-4 py-3">Profit</th>
            <th className="text-left px-4 py-3 w-1/3">Margin</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => {
            const w = Math.round((Number(r.profit) / max) * 100);
            const tone = r.margin_pct >= 50 ? 'bg-emerald-500'
              : r.margin_pct >= 25 ? 'bg-indigo-500' : 'bg-rose-500';
            return (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.SKU}</div>
                </td>
                <td className="px-4 py-3 text-right font-mono">{r.units_sold}</td>
                <td className="px-4 py-3 text-right">{money(r.revenue)}</td>
                <td className="px-4 py-3 text-right font-semibold">{money(r.profit)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${tone}`} style={{ width: `${Math.max(4,w)}%` }}/>
                    </div>
                    <span className="text-xs font-medium w-12 text-right">{pct(r.margin_pct)}</span>
                  </div>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr><td colSpan="5" className="text-center py-8 text-slate-500">No sales yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
