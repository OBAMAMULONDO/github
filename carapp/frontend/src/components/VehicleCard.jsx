import { Link } from 'react-router-dom';
import { uploadsBase } from '../api/client';
import { MapPin, Users, Gauge } from 'lucide-react';

const img = (src) => (!src ? '' : src.startsWith('http') ? src : `${uploadsBase}${src}`);

export default function VehicleCard({ v }) {
  return (
    <Link to={`/vehicles/${v._id}`} className="card overflow-hidden group hover:shadow-lg transition">
      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
        {v.images?.[0] && (
          <img src={img(v.images[0])} alt={v.name} className="h-full w-full object-cover group-hover:scale-105 transition" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">{v.name}</h3>
            <p className="text-xs text-slate-500">{v.make} · {v.model} · {v.year}</p>
          </div>
          <span className="badge bg-emerald-50 text-emerald-700">{v.status}</span>
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Users className="w-3 h-3"/>{v.seats}</span>
          <span className="flex items-center gap-1"><Gauge className="w-3 h-3"/>{v.transmission}</span>
          {v.location?.city && <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/>{v.location.city}</span>}
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <div>
            <span className="text-xl font-bold text-slate-900">${v.pricePerDay}</span>
            <span className="text-xs text-slate-500"> /day</span>
          </div>
          <span className="text-sm text-brand-600 font-medium">View →</span>
        </div>
      </div>
    </Link>
  );
}
