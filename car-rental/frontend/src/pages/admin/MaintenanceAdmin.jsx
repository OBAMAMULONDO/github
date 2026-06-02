import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function MaintenanceAdmin() {
  const [items, setItems] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle:'', type:'routine', description:'', cost:0 });
  const load = () => api.get('/maintenance').then(r => setItems(r.data));
  useEffect(() => { load(); api.get('/vehicles', {params:{limit:200}}).then(r => setVehicles(r.data.items)); }, []);
  const save = async () => {
    try { await api.post('/maintenance', form); toast.success('Record saved'); load(); }
    catch { toast.error('Failed'); }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Maintenance</h1>
      <div className="card p-4 mb-4 grid md:grid-cols-5 gap-3">
        <select className="input" value={form.vehicle} onChange={e => setForm({...form,vehicle:e.target.value})}>
          <option value="">Choose vehicle</option>
          {vehicles.map(v => <option key={v._id} value={v._id}>{v.make} {v.model} ({v.licensePlate})</option>)}
        </select>
        <select className="input" value={form.type} onChange={e => setForm({...form,type:e.target.value})}>
          {['routine','repair','inspection','damage'].map(t => <option key={t}>{t}</option>)}
        </select>
        <input className="input md:col-span-2" placeholder="Description" value={form.description} onChange={e => setForm({...form,description:e.target.value})}/>
        <input className="input" type="number" placeholder="Cost" value={form.cost} onChange={e => setForm({...form,cost:+e.target.value})}/>
        <button className="btn-primary md:col-span-5" onClick={save}>Save record</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600"><tr><th className="p-3">Date</th><th>Vehicle</th><th>Type</th><th>Description</th><th>Cost</th></tr></thead>
          <tbody>
            {items.map(m => (
              <tr key={m._id} className="border-t">
                <td className="p-3 text-xs">{new Date(m.date).toLocaleDateString()}</td>
                <td>{m.vehicle?.make} {m.vehicle?.model}</td>
                <td className="capitalize">{m.type}</td><td>{m.description}</td><td>${m.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
