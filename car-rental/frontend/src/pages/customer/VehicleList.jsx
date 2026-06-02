import { useEffect, useState } from 'react';
import api from '../../services/api';
import VehicleCard from '../../components/vehicles/VehicleCard';

export default function VehicleList() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ q:'', category:'', transmission:'', minPrice:'', maxPrice:'', seats:'' });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([,v]) => v));
    const { data } = await api.get('/vehicles', { params });
    setItems(data.items); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Available vehicles</h1>
      <div className="card p-4 mb-6 grid md:grid-cols-6 gap-3">
        <input className="input md:col-span-2" placeholder="Search make/model..." value={filters.q} onChange={e => setFilters({...filters,q:e.target.value})}/>
        <select className="input" value={filters.category} onChange={e => setFilters({...filters,category:e.target.value})}>
          <option value="">Any category</option>
          {['economy','compact','sedan','suv','luxury','van','sports'].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={filters.transmission} onChange={e => setFilters({...filters,transmission:e.target.value})}>
          <option value="">Any transmission</option>
          <option>automatic</option><option>manual</option>
        </select>
        <input className="input" placeholder="Min $" type="number" value={filters.minPrice} onChange={e => setFilters({...filters,minPrice:e.target.value})}/>
        <input className="input" placeholder="Max $" type="number" value={filters.maxPrice} onChange={e => setFilters({...filters,maxPrice:e.target.value})}/>
        <button className="btn-primary md:col-span-6" onClick={load}>Apply filters</button>
      </div>
      {loading ? <p className="text-center py-12 text-slate-500">Loading...</p> :
        items.length === 0 ? <p className="text-center py-12 text-slate-500">No vehicles found.</p> :
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(v => <VehicleCard key={v._id} v={v}/>)}
        </div>
      }
    </div>
  );
}
