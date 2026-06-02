import { useEffect, useState } from 'react';
import { categories } from '../../api';
import { toast } from 'react-toastify';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminCategories() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const load = () => categories.list().then((d) => setData(d.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try { await categories.create(form); toast.success('Created'); setForm({ name: '', description: '' }); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const del = async (id) => { if (!confirm('Delete?')) return; await categories.remove(id); load(); };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <form onSubmit={submit} className="card p-5 space-y-3">
        <h2 className="font-semibold text-slate-800">New Category</h2>
        <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required/>
        <textarea className="input" placeholder="Description" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}/>
        <button className="btn-primary w-full"><Plus className="w-4 h-4"/>Add</button>
      </form>
      <div className="card p-5 lg:col-span-2">
        <h2 className="font-semibold text-slate-800 mb-3">Categories</h2>
        <ul className="divide-y divide-slate-100">
          {data.map((c) => (
            <li key={c._id} className="py-3 flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">{c.name}</div>
                <div className="text-xs text-slate-500">{c.description}</div>
              </div>
              <button onClick={() => del(c._id)} className="btn-danger !p-2"><Trash2 className="w-4 h-4"/></button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
