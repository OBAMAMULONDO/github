import { useEffect, useState } from 'react';
import api from '../services/api';
import { socket } from '../services/socket';
import SlotCard from '../components/SlotCard';

export default function Slots() {
  const [slots, setSlots] = useState([]);
  const [filter, setFilter] = useState({ status: '', type: '', q: '' });
  const [qr, setQr] = useState(null);

  const load = async () => {
    const params = Object.fromEntries(Object.entries(filter).filter(([,v])=>v));
    const { data } = await api.get('/slots', { params });
    setSlots(data);
  };
  useEffect(() => { load(); }, [filter]);
  useEffect(() => {
    const upd = (p) => setSlots(s => s.map(x => x.id===p.slotId ? {...x, status:p.status} : x));
    socket.on('slot:update', upd);
    return () => socket.off('slot:update', upd);
  }, []);

  const reserve = async (slot) => {
    try {
      const { data } = await api.post('/reservations', { slotId: slot.id });
      setQr({ slot: slot.code, qr: data.qr, expires: data.expiresInMinutes });
    } catch (e) { alert(e.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <input placeholder="Search code" value={filter.q}
          onChange={e=>setFilter({...filter,q:e.target.value})}
          className="p-2 rounded border dark:bg-slate-700"/>
        <select value={filter.status} onChange={e=>setFilter({...filter,status:e.target.value})}
          className="p-2 rounded border dark:bg-slate-700">
          <option value="">All status</option>
          <option>available</option><option>reserved</option>
          <option>occupied</option><option>maintenance</option>
        </select>
        <select value={filter.type} onChange={e=>setFilter({...filter,type:e.target.value})}
          className="p-2 rounded border dark:bg-slate-700">
          <option value="">All types</option>
          <option>standard</option><option>compact</option>
          <option>ev</option><option>disabled</option><option>vip</option>
        </select>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {slots.map(s => <SlotCard key={s.id} slot={s} onReserve={reserve}/>)}
      </div>

      {qr && (
        <div onClick={()=>setQr(null)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded text-center max-w-xs">
            <h3 className="font-bold mb-2">Reserved {qr.slot}</h3>
            <img src={qr.qr} alt="QR" className="mx-auto"/>
            <p className="text-sm mt-2">Expires in {qr.expires} minutes</p>
          </div>
        </div>
      )}
    </div>
  );
}
