import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vehicles, bookings } from '../api';
import { uploadsBase } from '../api/client';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';
import { MapPin, Users, Gauge, Fuel, CarFront } from 'lucide-react';

const img = (src) => (!src ? '' : src.startsWith('http') ? src : `${uploadsBase}${src}`);

export default function VehicleDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState(null);
  const [form, setForm] = useState({ pickupDate: '', returnDate: '', paymentMethod: 'stripe' });
  const [busy, setBusy] = useState(false);

  useEffect(() => { vehicles.get(id).then(({ data }) => setV(data)); }, [id]);
  if (!v) return <div className="p-10">Loading…</div>;

  const days = form.pickupDate && form.returnDate
    ? Math.max(1, Math.ceil((new Date(form.returnDate) - new Date(form.pickupDate)) / 86400000)) : 0;
  const subtotal = days * v.pricePerDay;
  const tax = +(subtotal * 0.1).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  const book = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setBusy(true);
    try {
      const { data, checkoutUrl } = await bookings.create({ ...form, vehicle: v._id });
      toast.success('Booking created');
      if (checkoutUrl) { window.location.href = checkoutUrl; return; }
      navigate(`/bookings/${data._id}`);
    } catch (e) { toast.error(e.response?.data?.message || 'Booking failed'); }
    finally { setBusy(false); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="card overflow-hidden">
          <div className="aspect-[16/9] bg-slate-100">
            {v.images?.[0] && <img src={img(v.images[0])} alt={v.name} className="w-full h-full object-cover" />}
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{v.name}</h1>
                <p className="text-slate-500">{v.make} {v.model} · {v.year}</p>
              </div>
              <span className="badge bg-emerald-50 text-emerald-700 capitalize">{v.status}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <Stat icon={Users} label="Seats" value={v.seats} />
              <Stat icon={Gauge} label="Transmission" value={v.transmission} />
              <Stat icon={Fuel} label="Fuel" value={v.fuelType} />
              <Stat icon={CarFront} label="Doors" value={v.doors} />
            </div>
            {v.location?.city && (
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4"/> {v.location.address ? `${v.location.address}, ` : ''}{v.location.city}
              </div>
            )}
            {v.description && <p className="mt-4 text-slate-700">{v.description}</p>}
            {v.features?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {v.features.map((f) => <span key={f} className="badge bg-slate-100 text-slate-700">{f}</span>)}
              </div>
            )}
          </div>
        </div>
      </div>

      <aside className="card p-6 h-fit lg:sticky lg:top-20">
        <div className="flex items-baseline justify-between">
          <div className="text-3xl font-bold text-slate-900">${v.pricePerDay}<span className="text-sm text-slate-500"> /day</span></div>
          {v.deposit > 0 && <span className="text-xs text-slate-500">Deposit ${v.deposit}</span>}
        </div>
        <form className="mt-5 space-y-3" onSubmit={book}>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs text-slate-500">Pickup
              <input type="date" required className="input mt-1" value={form.pickupDate}
                onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}/>
            </label>
            <label className="text-xs text-slate-500">Return
              <input type="date" required className="input mt-1" value={form.returnDate}
                onChange={(e) => setForm({ ...form, returnDate: e.target.value })}/>
            </label>
          </div>
          <label className="text-xs text-slate-500 block">Payment
            <select className="input mt-1" value={form.paymentMethod}
              onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
              <option value="stripe">Card (Stripe)</option>
              <option value="cash">Cash on pickup</option>
              <option value="bank">Bank transfer</option>
            </select>
          </label>
          <div className="border-t border-slate-100 pt-3 text-sm space-y-1">
            <Row label={`$${v.pricePerDay} × ${days || 0} day(s)`} value={`$${subtotal.toFixed(2)}`} />
            <Row label="Tax (10%)" value={`$${tax.toFixed(2)}`} />
            <Row label="Total" value={`$${total.toFixed(2)}`} strong />
          </div>
          <button className="btn-primary w-full" disabled={busy || days === 0}>
            {busy ? 'Processing…' : 'Reserve now'}
          </button>
          {!user && <p className="text-xs text-slate-500 text-center">You'll be asked to log in first.</p>}
        </form>
      </aside>
    </div>
  );
}

function Stat({ icon: I, label, value }) {
  return (
    <div className="card !shadow-none border-slate-200 p-3">
      <I className="w-4 h-4 text-brand-600"/>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
      <div className="font-medium text-slate-800 capitalize">{value}</div>
    </div>
  );
}
function Row({ label, value, strong }) {
  return (
    <div className={`flex justify-between ${strong ? 'font-bold text-slate-900' : 'text-slate-600'}`}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}
