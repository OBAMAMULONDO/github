import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Reservations() {
  const [rows, setRows] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [f, setF] = useState({ space_id: '', customer_id: '', reserved_until: '' });
  const load = () => api.get('/reservations').then(r => setRows(r.data));
  useEffect(() => {
    load();
    api.get('/spaces?status=available').then(r => setSpaces(r.data));
    api.get('/customers').then(r => setCustomers(r.data));
  }, []);
  const add = async e => { e.preventDefault(); await api.post('/reservations', f); load(); };
  const cancel = async id => { await api.patch(`/reservations/${id}/cancel`); load(); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Reservation Management</h1>
      <form onSubmit={add} className="card grid grid-cols-2 md:grid-cols-4 gap-3 items-end">
        <select className="input" value={f.space_id} onChange={e => setF({ ...f, space_id: e.target.value })}>
          <option value="">Select space</option>{spaces.map(s => <option key={s.id} value={s.id}>{s.code}</option>)}</select>
        <select className="input" value={f.customer_id} onChange={e => setF({ ...f, customer_id: e.target.value })}>
          <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}</select>
        <input className="input" type="date" value={f.reserved_until} onChange={e => setF({ ...f, reserved_until: e.target.value })} />
        <button className="btn">Reserve</button>
      </form>
      <div className="card overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="text-left text-slate-500"><th className="py-2">Space</th><th>Customer</th><th>Status</th><th>Until</th><th></th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.id} className="border-t"><td className="py-2">{r.space_code}</td><td>{r.customer_name}</td>
          <td><span className="badge bg-slate-200">{r.status}</span></td><td>{r.reserved_until?.slice(0,10) || '-'}</td>
          <td>{r.status === 'active' && <button className="btn-ghost text-xs" onClick={() => cancel(r.id)}>Cancel</button>}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
