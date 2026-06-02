import { useEffect, useState } from 'react';
import { dashboardApi, activityApi, userApi } from '../api';
import { exportToPdf } from '../utils/exportReport';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faClockRotateLeft,
  faFilePdf,
  faDownload,
  faCalendar,
  faFilter,
  faSpinner,
  faChartSimple,
} from '@fortawesome/free-solid-svg-icons';

export default function Reports() {
  const [dashboard, setDashboard] = useState({ stats: null, chart: [] });
  const [activities, setActivities] = useState({ data: [], total: 0, page: 1, pages: 1 });
  const [users, setUsers] = useState({ data: [], total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const [statsRes, actsRes, usersRes] = await Promise.all([
        dashboardApi.stats(),
        activityApi.list({ dateFrom: dateFrom || undefined, dateTo: dateTo || undefined }),
        userApi.list({ page: 1, limit: 1000, dateFrom: dateFrom || undefined, dateTo: dateTo || undefined }),
      ]);
      setDashboard({ stats: statsRes, chart: statsRes.chart || [] });
      setActivities({ data: actsRes.data || [], total: actsRes.total, page: actsRes.page, pages: actsRes.pages });
      setUsers({ data: usersRes.data || [], total: usersRes.total, page: usersRes.page, pages: usersRes.pages });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [dateFrom, dateTo]);

  const downloadUsersPdf = () => {
    exportToPdf({
      title: `Users Report${daterangeSuffix()}`,
      filename: `users-report${daterangeSuffix()}.pdf`,
      columns: [
        { header: 'Name', key: 'name' },
        { header: 'Email', key: 'email' },
        { header: 'Role', key: 'role' },
        { header: 'Status', key: 'status' },
        { header: 'Created', key: 'created_at' },
      ],
      rows: (users.data || []).map((u) => ({
        name: u.name,
        email: u.email,
        role: u.role,
        status: u.status,
        created_at: new Date(u.created_at).toLocaleString(),
      })),
    });
  };

  const downloadActivitiesPdf = () => {
    exportToPdf({
      title: `Activity Logs Report${daterangeSuffix()}`,
      filename: `activity-logs-report${daterangeSuffix()}.pdf`,
      columns: [
        { header: 'User', key: 'user' },
        { header: 'Action', key: 'action' },
        { header: 'Entity', key: 'entity' },
        { header: 'IP', key: 'ip' },
        { header: 'Time', key: 'time' },
      ],
      rows: (activities.data || []).map((a) => ({
        user: a.user_name || 'System',
        action: a.action,
        entity: a.entity || '—',
        ip: a.ip_address || '—',
        time: new Date(a.created_at).toLocaleString(),
      })),
    });
  };

  const daterangeSuffix = () => {
    if (dateFrom || dateTo) {
      return ` (${dateFrom || '...'} to ${dateTo || '...'})`;
    }
    return '';
  };

  const clearDateFilter = () => {
    setDateFrom('');
    setDateTo('');
  };

  return (
    <div className="min-h-screen bg-white p-6 space-y-6">
      {/* Header */}
      <div className="border-b border-gray-100 pb-4">
        <h1 className="text-3xl font-light text-gray-900 tracking-tight">Reports</h1>
        <p className="text-sm text-gray-400 mt-1 font-normal">Generate and download clean PDF reports</p>
      </div>

      {/* Date Filter Bar */}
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
                onChange={(e) => setDateFrom(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-white text-gray-600"
              />
            </div>
            <span className="text-gray-300 text-sm">→</span>
            <div className="relative">
              <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-white text-gray-600"
              />
            </div>
            {(dateFrom || dateTo) && (
              <button
                onClick={clearDateFilter}
                className="text-xs text-gray-400 hover:text-gray-500 transition-colors underline"
              >
                Clear
              </button>
            )}
          </div>
          <div className="ml-auto text-xs text-gray-400">
            {loading ? (
              <FontAwesomeIcon icon={faSpinner} spin />
            ) : (
              <span>Updated</span>
            )}
          </div>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Users Report Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faUsers} className="text-base" />
              </div>
              <div>
                <div className="font-medium text-gray-800">Users Report</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {loading ? 'Loading...' : `${dashboard.stats?.totalUsers ?? 0} total users`}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Ready to export</div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Export a comprehensive users table including names, emails, roles, statuses, and creation dates.
          </p>
          <button
            onClick={downloadUsersPdf}
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FontAwesomeIcon icon={faFilePdf} className="text-rose-400" />
            <span>Download PDF</span>
            <FontAwesomeIcon icon={faDownload} className="text-xs text-gray-400" />
          </button>
        </div>

        {/* Activity Logs Report Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faClockRotateLeft} className="text-base" />
              </div>
              <div>
                <div className="font-medium text-gray-800">Activity Logs Report</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {loading ? 'Loading...' : `${(activities.data || []).length} records loaded`}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Audit trail</div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Export detailed activity logs including user actions, entities, IP addresses, and timestamps.
          </p>
          <button
            onClick={downloadActivitiesPdf}
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FontAwesomeIcon icon={faFilePdf} className="text-rose-400" />
            <span>Download PDF</span>
            <FontAwesomeIcon icon={faDownload} className="text-xs text-gray-400" />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 shadow-sm">
          <div className="flex flex-col items-center justify-center gap-3">
            <FontAwesomeIcon icon={faSpinner} spin className="text-gray-300 text-2xl" />
            <div className="text-sm text-gray-400">Loading report data...</div>
          </div>
        </div>
      )}

      {/* Empty State Hint */}
      {!loading && (activities.data || []).length === 0 && (users.data || []).length === 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 shadow-sm text-center">
          <div className="text-gray-300 mb-2">
            <FontAwesomeIcon icon={faChartSimple} className="text-3xl" />
          </div>
          <div className="text-sm text-gray-400">No data available for the selected date range</div>
          <button
            onClick={clearDateFilter}
            className="mt-3 text-xs text-gray-400 hover:text-gray-500 underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}