import { useEffect, useState } from 'react';
import api from '../services/api';
export default function Vehicles() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ plate:'', make:'', model:'', color:'' });
  const load = async () => { const { data } = await api.get('/vehicles'); setList(data); };
  useEffect(() => { load(); }, []);
  const add = async e => {
    e.preventDefault();
    await api.post('/vehicles', f);
    setF({ plate:'', make:'', model:'', color:'' }); load();
  };
  const del = async id => { await api.delete(`/vehicles/${id}`); load(); };
  return (
    <div className="space-y-4">
      <form onSubmit={add} className="bg-white dark:bg-slate-800 p-4 rounded shadow flex flex-wrap gap-2">
        {['plate','make','model','color'].map(k => (
          <input key={k} placeholder={k} value={f[k]}
            onChange={e=>setF({...f,[k]:e.target.value})}
            className="p-2 rounded border dark:bg-slate-700"/>
        ))}
        <button className="bg-blue-600 text-white px-4 rounded">Add</button>
      </form>
      <ul className="space-y-2">
        {list.map(v => (
          <li key={v.id} className="bg-white dark:bg-slate-800 p-3 rounded shadow flex justify-between">
            <span>{v.plate} · {v.make} {v.model} ({v.color})</span>
            <button onClick={()=>del(v.id)} className="text-red-500 text-sm">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
