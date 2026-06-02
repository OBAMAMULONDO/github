import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Assets() {
  const qc = useQueryClient();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const { data = [], isLoading } = useQuery({
    queryKey:['assets', q, status],
    queryFn: () => api.get('/assets', { params: { q, status } }).then(r=>r.data)
  });
  const del = useMutation({
    mutationFn: id => api.delete('/assets/'+id),
    onSuccess: () => { qc.invalidateQueries({queryKey:['assets']}); toast.success('Deleted'); }
  });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Assets</h2>
        <Link to="/assets/new" className="btn-primary">+ Add Asset</Link>
      </div>
      <div className="card flex gap-3 flex-wrap">
        <input className="input max-w-xs" placeholder="Search name/tag/barcode" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="input max-w-xs" value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['active','assigned','maintenance','retired','lost','damaged'].map(s=><option key={s}>{s}</option>)}
        </select>
        <a className="btn-ghost" href={(import.meta.env.VITE_API_URL||'http://localhost:4000/api')+'/assets/export'}>Export CSV</a>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-700">
            <tr>{['Tag','Barcode','Name','Category','Location','Status',''].map(h=><th key={h} className="py-2 pr-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan="7" className="py-6 text-center text-slate-500">Loading…</td></tr>}
            {!isLoading && !data.length && <tr><td colSpan="7" className="py-8 text-center text-slate-500">No assets yet</td></tr>}
            {data.map(a => (
              <tr key={a.id} className="border-b border-slate-100 dark:border-slate-700">
                <td className="py-2 pr-3 font-mono">{a.asset_tag}</td>
                <td className="py-2 pr-3 font-mono">{a.barcode_number}</td>
                <td className="py-2 pr-3 text-slate-900 dark:text-white">{a.asset_name}</td>
                <td className="py-2 pr-3">{a.category_name}</td>
                <td className="py-2 pr-3">{a.location_name}</td>
                <td className="py-2 pr-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs">{a.status}</span></td>
                <td className="py-2 pr-3 text-right space-x-2">
                  <a className="btn-ghost text-xs" target="_blank" href={(import.meta.env.VITE_API_URL||'http://localhost:4000/api')+'/barcode/png/'+a.barcode_number}>Barcode</a>
                  <Link to={`/assets/${a.id}/edit`} className="btn-ghost text-xs">Edit</Link>
                  <button onClick={()=>confirm('Delete?')&&del.mutate(a.id)} className="btn-ghost text-xs text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
