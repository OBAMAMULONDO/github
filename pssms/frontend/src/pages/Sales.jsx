import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Sales() {
  const [rows, setRows] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [f, setF] = useState({ space_id: '', customer_id: '', total_price: '', payment_plan: 'full' });
  const load = () => api.get('/sales').then(r => setRows(r.data));
  useEffect(() => {
    load();
    api.get('/spaces?status=available').then(r => setSpaces(r.data));
    api.get('/customers').then(r => setCustomers(r.data));
  }, []);
  const add = async e => { e.preventDefault(); await api.post('/sales', f); setF({ space_id: '', customer_id: '', total_price: '', payment_plan: 'full' }); load(); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Sales Management</h1>
      <form onSubmit={add} className="card grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
        <select className="input" value={f.space_id} onChange={e => setF({ ...f, space_id: e.target.value })}>
          <option value="">Select space</option>{spaces.map(s => <option key={s.id} value={s.id}>{s.code} (${s.price})</option>)}</select>
        <select className="input" value={f.customer_id} onChange={e => setF({ ...f, customer_id: e.target.value })}>
          <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}</select>
        <input className="input" type="number" placeholder="Total price" value={f.total_price} onChange={e => setF({ ...f, total_price: e.target.value })} />
        <select className="input" value={f.payment_plan} onChange={e => setF({ ...f, payment_plan: e.target.value })}>
          <option value="full">Full payment</option><option value="installment">Installment</option></select>
        <button className="btn">Record Sale</button>
      </form>
      <div className="card overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="text-left text-slate-500"><th className="py-2">#</th><th>Space</th><th>Customer</th><th>Agent</th><th>Price</th><th>Plan</th><th>Status</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.id} className="border-t"><td className="py-2">{r.id}</td><td>{r.space_code}</td><td>{r.customer_name}</td>
          <td>{r.agent_name}</td><td>${Number(r.total_price).toLocaleString()}</td><td>{r.payment_plan}</td>
          <td><span className="badge bg-slate-200">{r.status}</span></td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
