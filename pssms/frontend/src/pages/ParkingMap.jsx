import { useEffect, useState } from 'react';
import api from '../api/client';
const color = { available: 'bg-green-500', reserved: 'bg-amber-500', sold: 'bg-red-500', inactive: 'bg-slate-400' };
export default function ParkingMap() {
  const [spaces, setSpaces] = useState([]);
  useEffect(() => { api.get('/spaces').then(r => setSpaces(r.data)); }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Interactive Parking Lot Map</h1>
      <div className="flex gap-3 text-sm">
        {Object.entries(color).map(([k, v]) => <span key={k} className="flex items-center gap-1">
          <span className={`w-3 h-3 rounded ${v}`} />{k}</span>)}
      </div>
      <div className="card grid grid-cols-4 md:grid-cols-8 gap-3">
        {spaces.map(sp => (
          <div key={sp.id} title={`${sp.code} • ${sp.category} • $${sp.price}`}
            className={`aspect-square rounded-lg text-white flex flex-col items-center justify-center text-xs font-medium ${color[sp.status]}`}>
            <span>{sp.code}</span><span className="opacity-80 text-[10px] uppercase">{sp.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
