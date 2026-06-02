import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
export default function Audit() {
  const { data=[] } = useQuery({ queryKey:['audit'], queryFn:()=>api.get('/audit').then(r=>r.data) });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Audit Logs</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-700"><tr><th className="py-2 pr-3">When</th><th className="py-2 pr-3">User</th><th className="py-2 pr-3">Action</th><th className="py-2 pr-3">Description</th></tr></thead>
          <tbody>
            {data.map(l => (
              <tr key={l.id} className="border-b border-slate-100 dark:border-slate-700">
                <td className="py-2 pr-3">{new Date(l.created_at).toLocaleString()}</td>
                <td className="py-2 pr-3">{l.user_id||'—'}</td>
                <td className="py-2 pr-3">{l.action}</td>
                <td className="py-2 pr-3 text-slate-500">{l.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
