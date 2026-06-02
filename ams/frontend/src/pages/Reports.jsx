import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
export default function Reports() {
  const { data: summary=[] } = useQuery({ queryKey:['rep-sum'], queryFn:()=>api.get('/reports/inventory-summary').then(r=>r.data) });
  const { data: val=[] } = useQuery({ queryKey:['rep-val'], queryFn:()=>api.get('/reports/valuation').then(r=>r.data) });
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Reports</h2>
        <a className="btn-primary" href={(import.meta.env.VITE_API_URL||'http://localhost:4000/api')+'/reports/export-pdf'} target="_blank">Export PDF</a>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white">Inventory Summary</h3>
          <table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><th>Status</th><th>Count</th><th>Value</th></tr></thead>
            <tbody>{summary.map(r=><tr key={r.status} className="border-t border-slate-100 dark:border-slate-700"><td className="py-2">{r.status}</td><td>{r.total}</td><td>${Number(r.value||0).toFixed(2)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white">Valuation by Category</h3>
          <table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><th>Category</th><th>Total</th></tr></thead>
            <tbody>{val.map((r,i)=><tr key={i} className="border-t border-slate-100 dark:border-slate-700"><td className="py-2">{r.category||'—'}</td><td>${Number(r.total||0).toFixed(2)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
