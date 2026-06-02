import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';
import toast from 'react-hot-toast';

export default function CrudPage({ title, endpoint, fields }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const { data=[] } = useQuery({ queryKey:[endpoint], queryFn:()=>api.get('/'+endpoint).then(r=>r.data) });
  const save = useMutation({
    mutationFn: () => editing ? api.put(`/${endpoint}/${editing}`, form) : api.post('/'+endpoint, form),
    onSuccess: () => { qc.invalidateQueries({queryKey:[endpoint]}); setForm({}); setEditing(null); toast.success('Saved'); },
    onError: e => toast.error(e.response?.data?.message || 'Error')
  });
  const del = useMutation({
    mutationFn: id => api.delete(`/${endpoint}/${id}`),
    onSuccess: () => { qc.invalidateQueries({queryKey:[endpoint]}); toast.success('Deleted'); }
  });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form className="card lg:col-span-1 space-y-3" onSubmit={e=>{e.preventDefault(); save.mutate();}}>
          <h3 className="font-semibold text-slate-900 dark:text-white">{editing?'Edit':'Add'} {title.slice(0,-1)}</h3>
          {fields.map(f => (
            <div key={f.name}>
              <label className="label">{f.label}</label>
              {f.type==='select'
                ? <select className="input" value={form[f.name]||''} onChange={e=>setForm({...form,[f.name]:e.target.value})}><option value="">—</option>{f.options.map(o=><option key={o}>{o}</option>)}</select>
                : <input className="input" value={form[f.name]||''} onChange={e=>setForm({...form,[f.name]:e.target.value})} />}
            </div>
          ))}
          <div className="flex gap-2">
            <button className="btn-primary">Save</button>
            {editing && <button type="button" className="btn-ghost" onClick={()=>{setEditing(null); setForm({});}}>Cancel</button>}
          </div>
        </form>
        <div className="card lg:col-span-2 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-700">
              <tr>{fields.map(f=><th key={f.name} className="py-2 pr-3">{f.label}</th>)}<th></th></tr>
            </thead>
            <tbody>
              {!data.length && <tr><td colSpan={fields.length+1} className="py-6 text-center text-slate-500">No records</td></tr>}
              {data.map(r => (
                <tr key={r.id} className="border-b border-slate-100 dark:border-slate-700">
                  {fields.map(f => <td key={f.name} className="py-2 pr-3 text-slate-900 dark:text-white">{r[f.name]}</td>)}
                  <td className="text-right space-x-2">
                    <button className="btn-ghost text-xs" onClick={()=>{setEditing(r.id); setForm(r);}}>Edit</button>
                    <button className="btn-ghost text-xs text-red-600" onClick={()=>confirm('Delete?')&&del.mutate(r.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
