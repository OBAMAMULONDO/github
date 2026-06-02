import { useEffect, useState } from 'react';
import api from '../api/client';

const empty = { brand_name: '', generic_name: '', category: '', dosage_form: '' };

export default function Medicines() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(empty);

  const load = () => api.get('/medicines').then(r => setList(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/medicines', form);
    setForm(empty); load();
  };
  const remove = async (id) => {
    if (!confirm('Delete medicine and all its batches?')) return;
    await api.delete(`/medicines/${id}`); load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-med-ink">Medicines</h2>
        <p className="text-slate-500 text-sm">Manage the medicine catalog</p>
      </div>

      <form onSubmit={submit}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-3">
        <input required placeholder="Brand name" value={form.brand_name}
          onChange={e => setForm({ ...form, brand_name: e.target.value })}
          className="border border-slate-200 rounded-lg px-3 py-2" />
        <input required placeholder="Generic name" value={form.generic_name}
          onChange={e => setForm({ ...form, generic_name: e.target.value })}
          className="border border-slate-200 rounded-lg px-3 py-2" />
        <input required placeholder="Category" value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          className="border border-slate-200 rounded-lg px-3 py-2" />
        <input required placeholder="Dosage form" value={form.dosage_form}
          onChange={e => setForm({ ...form, dosage_form: e.target.value })}
          className="border border-slate-200 rounded-lg px-3 py-2" />
        <button className="md:col-span-4 bg-med-primary text-white py-2 rounded-lg font-medium hover:bg-teal-700">
          Add Medicine
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Generic</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Dosage</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {list.map(m => (
              <tr key={m.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold">{m.brand_name}</td>
                <td className="px-4 py-3">{m.generic_name}</td>
                <td className="px-4 py-3">{m.category}</td>
                <td className="px-4 py-3">{m.dosage_form}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => remove(m.id)}
                    className="text-med-danger hover:underline text-xs font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
