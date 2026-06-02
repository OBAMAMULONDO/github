import { Link, useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState({ city: '', pickupDate: '', returnDate: '' });
  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(Object.entries(q).filter(([_, v]) => v));
    navigate(`/vehicles?${params.toString()}`);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Rent your next car in minutes.
            </h1>
            <p className="mt-4 text-slate-200">
              Browse a curated fleet of economy, SUV, luxury and electric vehicles.
              Reserve instantly with secure online payment.
            </p>
          </div>

          <form onSubmit={submit} className="mt-10 card p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 text-slate-800">
            <div className="sm:col-span-2">
              <label className="text-xs text-slate-500">Location</label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input className="input pl-9" placeholder="City"
                  value={q.city} onChange={(e) => setQ({ ...q, city: e.target.value })}/>
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-500">Pickup</label>
              <input type="date" className="input" value={q.pickupDate} onChange={(e) => setQ({ ...q, pickupDate: e.target.value })}/>
            </div>
            <div>
              <label className="text-xs text-slate-500">Return</label>
              <input type="date" className="input" value={q.returnDate} onChange={(e) => setQ({ ...q, returnDate: e.target.value })}/>
            </div>
            <div className="sm:col-span-4">
              <button className="btn-primary w-full"><Search className="w-4 h-4"/>Search vehicles</button>
            </div>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Clock, title: 'Instant booking', text: 'Confirm in under a minute.' },
          { icon: ShieldCheck, title: 'Fully insured', text: 'Every rental includes coverage.' },
          { icon: MapPin, title: 'Convenient pickup', text: 'Multiple locations nationwide.' },
        ].map((f) => (
          <div key={f.title} className="card p-6">
            <f.icon className="text-brand-600 w-7 h-7" />
            <h3 className="mt-3 font-semibold text-slate-800">{f.title}</h3>
            <p className="text-sm text-slate-500">{f.text}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16 text-center">
        <Link to="/vehicles" className="btn-primary">Browse all vehicles</Link>
      </section>
    </div>
  );
}
