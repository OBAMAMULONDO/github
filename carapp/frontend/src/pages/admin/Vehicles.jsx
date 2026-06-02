import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { vehicles } from '../../api';
import { uploadsBase } from '../../api/client';
import { toast } from 'react-toastify';
import Pagination from '../../components/Pagination.jsx';
import { Plus, Pencil, Trash2 } from 'lucide-react';

const img = (src) => (!src ? '' : src.startsWith('http') ? src : `${uploadsBase}${src}`);

export default function AdminVehicles() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const load = () => vehicles.list({ page, limit: 12, search }).then(setData);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, search]);

  const del = async (id) => {
    if (!confirm('Deactivate this vehicle?')) return;
    await vehicles.remove(id); toast.success('Deactivated'); load();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-slate-800 mr-auto">Fleet</h1>
        <input className="input max-w-xs" placeholder="Search…" value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }}/>
        <Link to="/admin/vehicles/new" className="btn-primary"><Plus className="w-4 h-4"/>Add vehicle</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr><th className="p-3 text-left">Vehicle</th><th>Plate</th><th>Category</th><th>$/day</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {data.data.map((v) => (
              <tr key={v._id} className="border-t border-slate-100">
                <td className="p-3 flex items-center gap-3">
                  <div className="w-12 h-9 rounded bg-slate-100 overflow-hidden">
                    {v.images?.[0] && <img src={img(v.images[0])} alt="" className="w-full h-full object-cover"/>}
                  </div>
                  <div>
                    <div className="font-medium text-slate-800">{v.name}</div>
                    <div className="text-xs text-slate-500">{v.make} {v.model} · {v.year}</div>
                  </div>
                </td>
                <td>{v.licensePlate}</td>
                <td>{v.category?.name}</td>
                <td>${v.pricePerDay}</td>
                <td><span className="badge bg-emerald-50 text-emerald-700 capitalize">{v.status}</span></td>
                <td className="text-right pr-3 space-x-1">
                  <Link to={`/admin/vehicles/${v._id}/edit`} className="btn-secondary !p-2"><Pencil className="w-4 h-4"/></Link>
                  <button onClick={() => del(v._id)} className="btn-danger !p-2"><Trash2 className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
            {data.data.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-slate-500">No vehicles</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} onPage={setPage} />
    </div>
  );
}
