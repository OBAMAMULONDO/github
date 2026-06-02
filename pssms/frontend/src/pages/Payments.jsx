import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Payments() {
  const [rows, setRows] = useState([]);
  const [sales, setSales] = useState([]);
  const [f, setF] = useState({ sale_id: '', amount: '', method: 'cash', reference: '' });
  const load = () => api.get('/payments').then(r => setRows(r.data));
  useEffect(() => { load(); api.get('/sales').then(r => setSales(r.data)); }, []);
  const add = async e => { e.preventDefault(); await api.post('/payments', f); setF({ sale_id: '', amount: '', method: 'cash', reference: '' }); load(); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Payment Tracking</h1>
      <form onSubmit={add} className="card grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
        <select className="input" value={f.sale_id} onChange={e => setF({ ...f, sale_id: e.target.value })}>
          <option value="">Select sale</option>{sales.map(s => <option key={s.id} value={s.id}>#{s.id} {s.customer_name}</option>)}</select>
        <input className="input" type="number" placeholder="Amount" value={f.amount} onChange={e => setF({ ...f, amount: e.target.value })} />
        <select className="input" value={f.method} onChange={e => setF({ ...f, method: e.target.value })}>
          {['cash','card','bank_transfer','online'].map(m => <option key={m}>{m}</option>)}</select>
        <input className="input" placeholder="Reference" value={f.reference} onChange={e => setF({ ...f, reference: e.target.value })} />
        <button className="btn">Record Payment</button>
      </form>
      <div className="card overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="text-left text-slate-500"><th className="py-2">#</th><th>Sale</th><th>Amount</th><th>Method</th><th>Ref</th><th>Date</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.id} className="border-t"><td className="py-2">{r.id}</td><td>#{r.sale_id}</td>
          <td>${Number(r.amount).toLocaleString()}</td><td>{r.method}</td><td>{r.reference}</td><td>{r.paid_at?.slice(0,10)}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
