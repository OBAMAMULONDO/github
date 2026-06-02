import { useEffect, useState } from 'react';
import api from '../api/client';
const cats = ['standard', 'premium', 'vip', 'ev_charging'];
export default function Spaces() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ lot_id: 1, code: '', category: 'standard', price: '', floor: 1 });
  const [qr, setQr] = useState(null);
  const load = () => api.get('/spaces').then(r => setRows(r.data));
  useEffect(() => { load(); }, []);
  const add = async e => { e.preventDefault(); await api.post('/spaces', form); setForm({ ...form, code: '', price: '' }); load(); };
  const showQr = async id => { const { data } = await api.get(`/spaces/${id}/qrcode`); setQr(data.qr); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Parking Space Inventory</h1>
      <form onSubmit={add} className="card grid grid-cols-2 md:grid-cols-6 gap-3 items-end">
        <input className="input" placeholder="Code (A-105)" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} />
        <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {cats.map(c => <option key={c}>{c}</option>)}</select>
        <input className="input" type="number" placeholder="Floor" value={form.floor} onChange={e => setForm({ ...form, floor: e.target.value })} />
        <input className="input" type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <button className="btn">Add Space</button>
      </form>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th className="py-2">Code</th><th>Category</th><th>Floor</th><th>Price</th><th>Status</th><th>QR</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r.id} className="border-t">
            <td className="py-2">{r.code}</td><td className="capitalize">{r.category}</td><td>{r.floor}</td>
            <td>${Number(r.price).toLocaleString()}</td><td><span className="badge bg-slate-200">{r.status}</span></td>
            <td><button className="btn-ghost text-xs" onClick={() => showQr(r.id)}>Generate</button></td></tr>)}</tbody>
        </table>
      </div>
      {qr && <div className="card text-center"><h3 className="font-semibold mb-2">QR Code</h3><img src={qr} className="mx-auto w-40" /></div>}
    </div>
  );
}
