import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { vehicles, categories } from '../api';
import VehicleCard from '../components/VehicleCard.jsx';
import Pagination from '../components/Pagination.jsx';
import { Filter } from 'lucide-react';

export default function Vehicles() {
  const [sp, setSp] = useSearchParams();
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { categories.list().then((d) => setCats(d.data)); }, []);

  useEffect(() => {
    setLoading(true);
    const params = Object.fromEntries(sp.entries());
    vehicles.list({ ...params, limit: 12 })
      .then(setData).finally(() => setLoading(false));
  }, [sp]);

  const onChange = (k, v) => {
    const next = new URLSearchParams(sp);
    if (v) next.set(k, v); else next.delete(k);
    next.set('page', '1');
    setSp(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="card p-4 h-fit lg:sticky lg:top-20">
          <div className="flex items-center gap-2 font-semibold text-slate-800 mb-3"><Filter className="w-4 h-4"/>Filters</div>
          <Field label="Search"><input className="input" defaultValue={sp.get('search') || ''} onBlur={(e) => onChange('search', e.target.value)} /></Field>
          <Field label="City"><input className="input" defaultValue={sp.get('city') || ''} onBlur={(e) => onChange('city', e.target.value)} /></Field>
          <Field label="Category">
            <select className="input" value={sp.get('category') || ''} onChange={(e) => onChange('category', e.target.value)}>
              <option value="">All</option>
              {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Transmission">
            <select className="input" value={sp.get('transmission') || ''} onChange={(e) => onChange('transmission', e.target.value)}>
              <option value="">Any</option><option>automatic</option><option>manual</option>
            </select>
          </Field>
          <Field label="Fuel">
            <select className="input" value={sp.get('fuelType') || ''} onChange={(e) => onChange('fuelType', e.target.value)}>
              <option value="">Any</option><option>petrol</option><option>diesel</option><option>electric</option><option>hybrid</option>
            </select>
          </Field>
          <Field label="Seats ≥"><input type="number" min={1} className="input" defaultValue={sp.get('seats') || ''} onBlur={(e) => onChange('seats', e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Min $/day"><input type="number" className="input" defaultValue={sp.get('minPrice') || ''} onBlur={(e) => onChange('minPrice', e.target.value)} /></Field>
            <Field label="Max $/day"><input type="number" className="input" defaultValue={sp.get('maxPrice') || ''} onBlur={(e) => onChange('maxPrice', e.target.value)} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Pickup"><input type="date" className="input" value={sp.get('pickupDate') || ''} onChange={(e) => onChange('pickupDate', e.target.value)} /></Field>
            <Field label="Return"><input type="date" className="input" value={sp.get('returnDate') || ''} onChange={(e) => onChange('returnDate', e.target.value)} /></Field>
          </div>
        </aside>

        <section className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-slate-800">Vehicles</h1>
            <span className="text-sm text-slate-500">{data.total ?? 0} results</span>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="card h-72 animate-pulse" />)}
            </div>
          ) : data.data.length === 0 ? (
            <div className="card p-10 text-center text-slate-500">No vehicles match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {data.data.map((v) => <VehicleCard key={v._id} v={v} />)}
            </div>
          )}
          <Pagination page={data.page} pages={data.pages} onPage={(p) => onChange('page', String(p))} />
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return <div className="mb-3"><label className="text-xs text-slate-500">{label}</label>{children}</div>;
}
