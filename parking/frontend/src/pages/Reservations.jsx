import { useEffect, useState } from 'react';
import api from '../services/api';
import useCountdown from '../hooks/useCountdown';

function Row({ r, onChange }) {
  const c = useCountdown(r.status==='reserved' ? r.expires_at : null);
  const act = async (path) => { await api.post(`/reservations/${r.id}/${path}`); onChange(); };
  return (
    <tr className="border-b dark:border-slate-700">
      <td className="p-2">#{r.id}</td>
      <td className="p-2">{r.slot_code}</td>
      <td className="p-2">{r.plate || '-'}</td>
      <td className="p-2">{r.status}</td>
      <td className="p-2">{r.status==='reserved' ? c : '-'}</td>
      <td className="p-2">${(+r.fee || 0).toFixed(2)}</td>
      <td className="p-2 space-x-1">
        {r.status==='reserved' && <button onClick={()=>act('checkin')} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Check-in</button>}
        {r.status==='active'   && <button onClick={()=>act('checkout')} className="px-2 py-1 bg-blue-600 text-white rounded text-xs">Check-out</button>}
        {(r.status==='reserved'||r.status==='active') &&
          <button onClick={()=>act('cancel')} className="px-2 py-1 bg-red-500 text-white rounded text-xs">Cancel</button>}
      </td>
    </tr>
  );
}

export default function Reservations() {
  const [rows, setRows] = useState([]);
  const load = async () => { const { data } = await api.get('/reservations'); setRows(data); };
  useEffect(() => { load(); }, []);
  return (
    <div className="bg-white dark:bg-slate-800 rounded shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 dark:bg-slate-700 text-left">
          <tr><th className="p-2">ID</th><th className="p-2">Slot</th><th className="p-2">Vehicle</th>
              <th className="p-2">Status</th><th className="p-2">Expires</th>
              <th className="p-2">Fee</th><th className="p-2">Actions</th></tr>
        </thead>
        <tbody>{rows.map(r => <Row key={r.id} r={r} onChange={load}/>)}</tbody>
      </table>
    </div>
  );
}
