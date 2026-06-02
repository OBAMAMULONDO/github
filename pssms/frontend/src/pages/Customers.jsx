import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Customers() {
  const [rows, setRows] = useState([]);
  const [f, setF] = useState({ full_name: '', email: '', phone: '', company: '' });
  const load = () => api.get('/customers').then(r => setRows(r.data));
  useEffect(() => { load(); }, []);
  const add = async e => { e.preventDefault(); await api.post('/customers', f); setF({ full_name: '', email: '', phone: '', company: '' }); load(); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Customer Management</h1>
      <form onSubmit={add} className="card grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
        <input className="input" placeholder="Full name" value={f.full_name} onChange={e => setF({ ...f, full_name: e.target.value })} />
        <input className="input" placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
        <input className="input" placeholder="Phone" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
        <input className="input" placeholder="Company" value={f.company} onChange={e => setF({ ...f, company: e.target.value })} />
        <button className="btn">Add Customer</button>
      </form>
      <div className="card overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="text-left text-slate-500"><th className="py-2">Name</th><th>Email</th><th>Phone</th><th>Company</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.id} className="border-t"><td className="py-2">{r.full_name}</td><td>{r.email}</td><td>{r.phone}</td><td>{r.company}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
