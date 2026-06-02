import { useEffect, useState } from 'react';
import { activityApi } from '../api';
import Pagination from '../components/Pagination.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faFilter } from '@fortawesome/free-solid-svg-icons';

export default function Activities() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const load = async () => {
    try {
      const res = await activityApi.list({
        page,
        limit: 20,
        dateFrom: dateFrom || undefined,
        dateTo: dateTo || undefined,
      });
      setData({ ...res, page, pages: res.pages, total: res.total });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [page, dateFrom, dateTo]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-800">Activity Logs</h1>
      
      <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <FontAwesomeIcon icon={faFilter} className="text-sm" />
            <span className="text-sm font-medium text-gray-500">Filter by date</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => { setPage(1); setDateFrom(e.target.value); }}
                className="pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-white text-gray-600"
              />
            </div>
            <span className="text-gray-300 text-sm">→</span>
            <div className="relative">
              <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => { setPage(1); setDateTo(e.target.value); }}
                className="pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-white text-gray-600"
              />
            </div>
            {(dateFrom || dateTo) && (
              <button
                onClick={() => { setPage(1); setDateFrom(''); setDateTo(''); }}
                className="text-xs text-gray-400 hover:text-gray-500 transition-colors underline"
              >
                Clear
              </button>
            )}
          </div>
          <div className="ml-auto text-xs text-gray-400">
            {data.total ? `${data.total} records` : ''}
          </div>
        </div>
      </div>
      
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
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
              <tr key={a.id} className="border-t border-slate-100">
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
