import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function VehicleDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [v, setV] = useState(null);
  const [pickupDate, setPickup] = useState('');
  const [returnDate, setReturn] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { api.get(`/vehicles/${id}`).then(r => setV(r.data)); }, [id]);

  const book = async () => {
    if (!user) return nav('/login');
    if (!pickupDate || !returnDate) return toast.error('Choose pickup and return dates');
    setSubmitting(true);
    try {
      const { data } = await api.post('/bookings', { vehicleId: id, pickupDate, returnDate });
      toast.success(`Booking created: ${data.bookingNumber}`);
      nav('/bookings');
    } catch (e) { toast.error(e.response?.data?.message || 'Booking failed'); }
    setSubmitting(false);
  };

  if (!v) return <p className="p-12 text-center">Loading...</p>;
  const days = pickupDate && returnDate
    ? Math.max(1, Math.ceil((new Date(returnDate) - new Date(pickupDate)) / 86400000)) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="card overflow-hidden">
          <div className="aspect-video bg-slate-100 flex items-center justify-center text-6xl">🚗</div>
          <div className="p-6">
            <h1 className="text-2xl font-bold">{v.make} {v.model} <span className="text-slate-400 font-normal">{v.year}</span></h1>
            <p className="text-slate-600 mt-2">{v.description || 'A great ride for any occasion.'}</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <Info label="Category" value={v.category}/>
              <Info label="Transmission" value={v.transmission}/>
              <Info label="Fuel" value={v.fuelType}/>
              <Info label="Seats" value={v.seats}/>
            </div>
            {v.features?.length > 0 && (
              <>
                <h3 className="mt-6 font-semibold">Features</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {v.features.map(f => <span key={f} className="px-2 py-1 bg-slate-100 rounded text-xs">{f}</span>)}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="card p-6 h-fit sticky top-20">
        <p className="text-3xl font-bold text-brand-700">${v.pricePerDay}<span className="text-base text-slate-500 font-normal">/day</span></p>
        <div className="mt-4 space-y-3">
          <label className="block text-sm">Pickup date
            <input type="datetime-local" className="input mt-1" value={pickupDate} onChange={e => setPickup(e.target.value)}/>
          </label>
          <label className="block text-sm">Return date
            <input type="datetime-local" className="input mt-1" value={returnDate} onChange={e => setReturn(e.target.value)}/>
          </label>
        </div>
        {days > 0 && (
          <div className="mt-4 border-t pt-4 text-sm space-y-1">
            <div className="flex justify-between"><span>{days} day{days>1?'s':''}</span><span>${(days*v.pricePerDay).toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Taxes (10%)</span><span>${(days*v.pricePerDay*0.1).toFixed(2)}</span></div>
            <div className="flex justify-between font-semibold text-base pt-1 border-t"><span>Total</span><span>${(days*v.pricePerDay*1.1).toFixed(2)}</span></div>
          </div>
        )}
        <button className="btn-primary w-full mt-4" disabled={submitting} onClick={book}>
          {submitting ? 'Booking...' : 'Book now'}
        </button>
      </div>
    </div>
  );
}
const Info = ({label,value}) => (
  <div><p className="text-slate-500 text-xs uppercase">{label}</p><p className="font-medium capitalize">{value}</p></div>
);
