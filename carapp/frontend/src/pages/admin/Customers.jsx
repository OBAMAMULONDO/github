import { useEffect, useState } from 'react';
import { users } from '../../api';
import Pagination from '../../components/Pagination.jsx';

export default function AdminCustomers() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  useEffect(() => { users.list({ page, limit: 20, search, role: 'customer' }).then(setData); }, [page, search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-slate-800 mr-auto">Customers</h1>
        <input className="input max-w-xs" placeholder="Search…" value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }}/>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr><th className="p-3 text-left">Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {data.data.map((u) => (
              <tr key={u._id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone || '—'}</td>
                <td><span className="badge bg-emerald-50 text-emerald-700">{u.status}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {data.data.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No customers</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} onPage={setPage} />
    </div>
  );
}
