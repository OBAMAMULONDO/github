import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bookings, reports } from '../api';
import { uploadsBase } from '../api/client';

const img = (src) => (!src ? '' : src.startsWith('http') ? src : `${uploadsBase}${src}`);

const statusColor = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-blue-50 text-blue-700',
  in_progress: 'bg-emerald-50 text-emerald-700',
  completed: 'bg-slate-100 text-slate-700',
  cancelled: 'bg-red-50 text-red-700',
};

export default function MyBookings() {
  const [data, setData] = useState([]);
  useEffect(() => { bookings.mine().then((d) => setData(d.data)); }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">My Bookings</h1>
      {data.length === 0 && <div className="card p-10 text-center text-slate-500">No bookings yet. <Link to="/vehicles" className="text-brand-600">Browse vehicles</Link></div>}
      <div className="space-y-3">
        {data.map((b) => (
          <div key={b._id} className="card p-4 flex items-center gap-4">
            <div className="w-24 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
              {b.vehicle?.images?.[0] && <img src={img(b.vehicle.images[0])} alt="" className="w-full h-full object-cover"/>}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">{b.vehicle?.name}</div>
              <div className="text-xs text-slate-500">#{b.bookingNumber}</div>
              <div className="text-sm text-slate-600">{new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()} · {b.days}d</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-slate-900">${b.totalAmount.toFixed(2)}</div>
              <span className={`badge ${statusColor[b.status] || ''} capitalize`}>{b.status.replace('_',' ')}</span>
            </div>
            <div className="flex flex-col gap-2">
              <Link to={`/bookings/${b._id}`} className="btn-secondary !py-1.5">Details</Link>
              <a href={reports.invoicePdf(b._id)} target="_blank" rel="noreferrer" className="btn-secondary !py-1.5">Invoice</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
