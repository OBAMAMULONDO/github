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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Reports</h1>
        <p className="text-sm text-slate-500">Generate and download clear reports as PDF</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <div>
              <div className="font-semibold text-slate-800 dark:text-slate-100">Users Report</div>
              <div className="text-xs text-slate-500">Total users: {dashboard.stats?.totalUsers ?? '—'}</div>
            </div>
          </div>
          <p className="text-sm text-slate-500 mb-4">Download a clean Users table as a PDF document.</p>
          <button
            onClick={downloadUsersPdf}
            disabled={loading}
            className="btn-primary inline-flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faFilePdf} />
            <span>Download PDF</span>
            <FontAwesomeIcon icon={faDownload} className="text-xs" />
          </button>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <FontAwesomeIcon icon={faClockRotateLeft} />
            </div>
            <div>
              <div className="font-semibold text-slate-800 dark:text-slate-100">Activity Logs Report</div>
              <div className="text-xs text-slate-500">Records loaded: {(activities.data || []).length}</div>
            </div>
          </div>
          <p className="text-sm text-slate-500 mb-4">Download activity logs as a formatted PDF.</p>
          <button
            onClick={downloadActivitiesPdf}
            disabled={loading}
            className="btn-primary inline-flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faFilePdf} />
            <span>Download PDF</span>
            <FontAwesomeIcon icon={faDownload} className="text-xs" />
          </button>
        </div>
      </div>

      {loading && (
        <div className="card p-8">
          <div className="text-sm text-slate-500">Loading report data…</div>
        </div>
      )}
    </div>
  );
}
