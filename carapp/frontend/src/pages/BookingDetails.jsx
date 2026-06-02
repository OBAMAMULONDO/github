import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { bookings, reports } from '../api';
import { toast } from 'react-toastify';

export default function BookingDetails() {
  const { id } = useParams();
  const [b, setB] = useState(null);
  const load = () => bookings.get(id).then((d) => setB(d.data));
  useEffect(() => { load(); }, [id]);
  if (!b) return <div className="p-10">Loading…</div>;

  const cancel = async () => {
    if (!confirm('Cancel this booking?')) return;
    try { await bookings.cancel(b._id, 'customer cancel'); toast.success('Cancelled'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Booking #{b.bookingNumber}</h1>
            <p className="text-sm text-slate-500 capitalize">{b.status.replace('_',' ')} · {b.paymentStatus}</p>
          </div>
          <a href={reports.invoicePdf(b._id)} target="_blank" rel="noreferrer" className="btn-secondary">Download invoice</a>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <Info label="Vehicle" value={`${b.vehicle.name} (${b.vehicle.licensePlate})`} />
          <Info label="Customer" value={b.customer.name} />
          <Info label="Pickup" value={new Date(b.pickupDate).toLocaleString()} />
          <Info label="Return" value={new Date(b.returnDate).toLocaleString()} />
          <Info label="Days" value={b.days} />
          <Info label="Total" value={`$${b.totalAmount.toFixed(2)}`} />
          {b.pickupLocation && <Info label="Pickup location" value={b.pickupLocation} />}
          {b.returnLocation && <Info label="Return location" value={b.returnLocation} />}
        </dl>
        {!['cancelled','completed','in_progress'].includes(b.status) && (
          <button onClick={cancel} className="btn-danger mt-6">Cancel booking</button>
        )}
      </div>
    </div>
  );
}
function Info({ label, value }) {
  return <div><dt className="text-slate-500">{label}</dt><dd className="font-medium text-slate-800">{String(value)}</dd></div>;
}
