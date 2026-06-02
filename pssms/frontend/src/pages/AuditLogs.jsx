import { useEffect, useState } from 'react';
import api from '../api/client';
export default function AuditLogs() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/audit').then(r => setRows(r.data)).catch(() => {}); }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Audit Logs</h1>
      <div className="card overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="text-left text-slate-500"><th className="py-2">User</th><th>Action</th><th>Entity</th><th>Time</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.id} className="border-t"><td className="py-2">{r.full_name || '—'}</td><td>{r.action}</td>
          <td>{r.entity_type} #{r.entity_id}</td><td>{r.created_at?.replace('T',' ').slice(0,19)}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
