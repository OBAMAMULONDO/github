import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Download, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MyBookings() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/bookings/me').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try { await api.put(`/bookings/${id}/cancel`); toast.success('Cancelled'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
      {items.length === 0 ? <p className="text-slate-500">No bookings yet.</p> :
        <div className="space-y-3">
          {items.map(b => (
            <div key={b._id} className="card p-4 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{b.vehicle?.make} {b.vehicle?.model}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    {pending:'bg-yellow-100 text-yellow-800',confirmed:'bg-blue-100 text-blue-800',
                     active:'bg-green-100 text-green-800',completed:'bg-slate-100 text-slate-700',
                     cancelled:'bg-red-100 text-red-800'}[b.status]}`}>{b.status}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">#{b.bookingNumber} · {new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</p>
                <p className="text-sm font-semibold mt-1">${b.totalAmount?.toFixed(2)}</p>
              </div>
              <div className="flex gap-2">
                <a className="btn-outline" href={`/api/bookings/${b._id}/invoice.pdf`} target="_blank" rel="noreferrer"><Download size={16}/>Invoice</a>
                {['pending','confirmed'].includes(b.status) &&
                  <button className="btn-outline text-red-600" onClick={() => cancel(b._id)}><XCircle size={16}/>Cancel</button>}
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
