import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function DriversAdmin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name:'', phone:'', licenseNumber:'', pricePerDay: 40 });
  const load = () => api.get('/drivers').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);
  const save = async () => {
    try { await api.post('/drivers', form); toast.success('Driver added'); setForm({name:'',phone:'',licenseNumber:'',pricePerDay:40}); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Drivers</h1>
      <div className="card p-4 mb-4 grid md:grid-cols-5 gap-3">
        <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({...form,name:e.target.value})}/>
        <input className="input" placeholder="Phone" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})}/>
        <input className="input" placeholder="License #" value={form.licenseNumber} onChange={e => setForm({...form,licenseNumber:e.target.value})}/>
        <input className="input" type="number" placeholder="$/day" value={form.pricePerDay} onChange={e => setForm({...form,pricePerDay:+e.target.value})}/>
        <button className="btn-primary" onClick={save}>Add</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600"><tr><th className="p-3">Name</th><th>Phone</th><th>License</th><th>$/day</th><th>Available</th></tr></thead>
          <tbody>
            {items.map(d => (
              <tr key={d._id} className="border-t">
                <td className="p-3">{d.name}</td><td>{d.phone}</td><td>{d.licenseNumber}</td><td>${d.pricePerDay}</td>
                <td>{d.isAvailable ? '✅' : '❌'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
