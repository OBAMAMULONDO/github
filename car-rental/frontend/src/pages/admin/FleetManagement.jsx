import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

const empty = { make:'', model:'', year:2024, category:'sedan', licensePlate:'', transmission:'automatic', fuelType:'petrol', seats:5, pricePerDay:50, status:'available' };

export default function FleetManagement() {
  const [items, setItems] = useState([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(empty);
  const load = () => api.get('/vehicles', { params:{ limit: 100 }}).then(r => setItems(r.data.items));
  useEffect(() => { load(); }, []);

  const save = async () => {
    try { await api.post('/vehicles', form); toast.success('Vehicle added'); setShow(false); setForm(empty); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };
  const del = async (id) => { if(!confirm('Delete?'))return; await api.delete(`/vehicles/${id}`); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Fleet</h1>
        <button className="btn-primary" onClick={() => setShow(s => !s)}><Plus size={16}/>Add vehicle</button>
      </div>
      {show && (
        <div className="card p-4 mb-4 grid md:grid-cols-3 gap-3">
          {['make','model','licensePlate'].map(k => (
            <input key={k} className="input" placeholder={k} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})}/>
          ))}
          <input className="input" type="number" placeholder="Year" value={form.year} onChange={e => setForm({...form,year:+e.target.value})}/>
          <input className="input" type="number" placeholder="Seats" value={form.seats} onChange={e => setForm({...form,seats:+e.target.value})}/>
          <input className="input" type="number" placeholder="$/day" value={form.pricePerDay} onChange={e => setForm({...form,pricePerDay:+e.target.value})}/>
          <select className="input" value={form.category} onChange={e => setForm({...form,category:e.target.value})}>
            {['economy','compact','sedan','suv','luxury','van','sports'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="input" value={form.transmission} onChange={e => setForm({...form,transmission:e.target.value})}>
            <option>automatic</option><option>manual</option>
          </select>
          <select className="input" value={form.fuelType} onChange={e => setForm({...form,fuelType:e.target.value})}>
            <option>petrol</option><option>diesel</option><option>electric</option><option>hybrid</option>
          </select>
          <button className="btn-primary md:col-span-3" onClick={save}>Save vehicle</button>
        </div>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr><th className="p-3">Vehicle</th><th>Plate</th><th>Category</th><th>Price/day</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {items.map(v => (
              <tr key={v._id} className="border-t">
                <td className="p-3">{v.make} {v.model} <span className="text-slate-400">({v.year})</span></td>
                <td>{v.licensePlate}</td><td className="capitalize">{v.category}</td><td>${v.pricePerDay}</td>
                <td><span className="capitalize">{v.status}</span></td>
                <td><button onClick={() => del(v._id)} className="text-red-600 p-2"><Trash2 size={16}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
