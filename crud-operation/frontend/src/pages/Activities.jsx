import { useEffect, useState } from 'react';
import { activityApi } from '../api';
import Pagination from '../components/Pagination.jsx';

export default function Activities() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  useEffect(() => { activityApi.list({ page, limit: 20 }).then(setData).catch(() => {}); }, [page]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Activity Logs</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300">
            <tr>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Action</th>
              <th className="p-3 text-left">Entity</th>
              <th className="p-3 text-left">IP</th>
              <th className="p-3 text-left">Time</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((a) => (
              <tr key={a.id} className="border-t border-slate-100 dark:border-slate-700">
                <td className="p-3">{a.user_name || 'System'}</td>
                <td className="p-3">{a.action}</td>
                <td className="p-3">{a.entity || '—'}</td>
                <td className="p-3">{a.ip_address || '—'}</td>
                <td className="p-3">{new Date(a.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {data.data.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No activity</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} onPage={setPage} />
    </div>
  );
}
