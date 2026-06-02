import { Link } from 'react-router-dom';
import { Users, Fuel, Settings2, MapPin } from 'lucide-react';

export default function VehicleCard({ v }) {
  return (
    <Link to={`/vehicles/${v._id}`} className="card overflow-hidden hover:shadow-md transition group">
      <div className="aspect-video bg-slate-100 flex items-center justify-center text-slate-400">
        {v.images?.[0]
          ? <img src={v.images[0]} alt={v.model} className="w-full h-full object-cover group-hover:scale-105 transition"/>
          : <span className="text-4xl">🚗</span>}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold">{v.make} {v.model}</h3>
            <p className="text-xs text-slate-500 capitalize">{v.category} · {v.year}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-brand-700">${v.pricePerDay}</p>
            <p className="text-xs text-slate-500">/day</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
          <span className="flex items-center gap-1"><Users size={14}/>{v.seats}</span>
          <span className="flex items-center gap-1"><Settings2 size={14}/>{v.transmission}</span>
          <span className="flex items-center gap-1"><Fuel size={14}/>{v.fuelType}</span>
          {v.location?.city && <span className="flex items-center gap-1"><MapPin size={14}/>{v.location.city}</span>}
        </div>
      </div>
    </Link>
  );
}
