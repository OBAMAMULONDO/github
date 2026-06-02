import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const statuses = ['pending','confirmed','active','completed','cancelled'];

export default function BookingsAdmin() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/bookings').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const update = async (id, status) => {
    try { await api.put(`/bookings/${id}/status`, { status }); toast.success('Updated'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Bookings</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr><th className="p-3">#</th><th>Customer</th><th>Vehicle</th><th>Dates</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {items.map(b => (
              <tr key={b._id} className="border-t">
                <td className="p-3 font-mono text-xs">{b.bookingNumber}</td>
                <td>{b.customer?.name}</td>
                <td>{b.vehicle?.make} {b.vehicle?.model}</td>
                <td className="text-xs">{new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</td>
                <td>${b.totalAmount?.toFixed(2)}</td>
                <td>
                  <select className="input !py-1" value={b.status} onChange={e => update(b._id, e.target.value)}>
                    {statuses.map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
