import { useEffect, useState } from 'react';
import api from '../api/client';
import StatusBadge from '../components/StatusBadge';

const empty = { medicine_id: '', batch_number: '', quantity: 0, manufacturing_date: '', expiry_date: '', supplier_id: '' };

export default function Batches() {
  const [batches, setBatches] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState(empty);

  const load = async () => {
    const params = {};
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    const { data } = await api.get('/batches', { params });
    setBatches(data);
  };

  useEffect(() => { api.get('/medicines').then(r => setMedicines(r.data)); }, []);
  useEffect(() => { load(); }, [search, statusFilter]);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/batches', form);
    setForm(empty);
    load();
  };

  const remove = async (id) => {
    if (!confirm('Delete batch?')) return;
    await api.delete(`/batches/${id}`);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-med-ink">Batch Management</h2>
        <p className="text-slate-500 text-sm">Add manufacturing batches and filter by name or batch number</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-semibold mb-4">Add New Batch</h3>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select required value={form.medicine_id}
            onChange={e => setForm({ ...form, medicine_id: e.target.value })}
            className="border border-slate-200 rounded-lg px-3 py-2">
            <option value="">Select medicine…</option>
            {medicines.map(m => (
              <option key={m.id} value={m.id}>{m.brand_name} ({m.generic_name})</option>
            ))}
          </select>
          <input required placeholder="Batch number" value={form.batch_number}
            onChange={e => setForm({ ...form, batch_number: e.target.value })}
            className="border border-slate-200 rounded-lg px-3 py-2" />
          <input type="number" min="0" placeholder="Quantity" value={form.quantity}
            onChange={e => setForm({ ...form, quantity: e.target.value })}
            className="border border-slate-200 rounded-lg px-3 py-2" />
          <label className="text-sm text-slate-500">Manufacturing date
            <input required type="date" value={form.manufacturing_date}
              onChange={e => setForm({ ...form, manufacturing_date: e.target.value })}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2" />
          </label>
          <label className="text-sm text-slate-500">Expiry date
            <input required type="date" value={form.expiry_date}
              onChange={e => setForm({ ...form, expiry_date: e.target.value })}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2" />
          </label>
          <input type="number" placeholder="Supplier ID (optional)" value={form.supplier_id}
            onChange={e => setForm({ ...form, supplier_id: e.target.value })}
            className="border border-slate-200 rounded-lg px-3 py-2" />
          <button className="md:col-span-3 bg-med-primary text-white py-2 rounded-lg font-medium hover:bg-teal-700">
            Save Batch
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-wrap gap-3">
        <input placeholder="Search by generic, brand, or batch #"
          value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-[260px] border border-slate-200 rounded-lg px-3 py-2" />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2">
          <option value="">All statuses</option>
          <option value="EXPIRED">Expired</option>
          <option value="NEAR_EXPIRY">Near expiry</option>
          <option value="GOOD">Safe</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Medicine</th>
              <th className="px-4 py-3">Batch #</th>
              <th className="px-4 py-3">Mfg</th>
              <th className="px-4 py-3">Expiry</th>
              <th className="px-4 py-3 text-right">Qty</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {batches.map(b => (
              <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                <td className="px-4 py-3">
                  <div className="font-semibold">{b.brand_name}</div>
                  <div className="text-xs text-slate-500">{b.generic_name}</div>
                </td>
                <td className="px-4 py-3 font-mono text-xs">{b.batch_number}</td>
                <td className="px-4 py-3">{b.manufacturing_date}</td>
                <td className="px-4 py-3">{b.expiry_date}</td>
                <td className="px-4 py-3 text-right">{b.quantity}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => remove(b.id)}
                    className="text-med-danger hover:underline text-xs font-medium">Delete</button>
                </td>
              </tr>
            ))}
            {!batches.length && (
              <tr><td colSpan="7" className="px-4 py-8 text-center text-slate-400">No batches match your filters</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
