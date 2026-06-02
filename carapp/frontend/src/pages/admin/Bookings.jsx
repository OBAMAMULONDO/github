import { useEffect, useState } from 'react';
import { bookings, reports } from '../../api';
import { toast } from 'react-toastify';
import Pagination from '../../components/Pagination.jsx';

const STATUSES = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];

export default function AdminBookings() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');

  const load = () => bookings.list({ page, limit: 20, status: status || undefined }).then(setData);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, status]);

  const setS = async (id, s) => { await bookings.setStatus(id, s); toast.success('Updated'); load(); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-slate-800 mr-auto">Bookings</h1>
        <select className="input max-w-xs" value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr><th className="p-3 text-left">#</th><th>Customer</th><th>Vehicle</th><th>Dates</th><th>Total</th><th>Status</th><th>Invoice</th></tr>
          </thead>
          <tbody>
            {data.data.map((b) => (
              <tr key={b._id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{b.bookingNumber}</td>
                <td>{b.customer?.name}</td>
                <td>{b.vehicle?.name}</td>
                <td>{new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</td>
                <td>${b.totalAmount.toFixed(2)}</td>
                <td>
                  <select className="input !py-1" value={b.status} onChange={(e) => setS(b._id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td><a className="text-brand-600" href={reports.invoicePdf(b._id)} target="_blank" rel="noreferrer">PDF</a></td>
              </tr>
            ))}
            {data.data.length === 0 && <tr><td colSpan={7} className="p-8 text-center text-slate-500">No bookings</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} onPage={setPage} />
    </div>
  );
}
