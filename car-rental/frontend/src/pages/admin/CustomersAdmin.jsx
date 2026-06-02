import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function CustomersAdmin() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get('/users').then(r => setItems(r.data)); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Customers</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600"><tr><th className="p-3">Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>
            {items.map(u => (
              <tr key={u._id} className="border-t">
                <td className="p-3">{u.name}</td><td>{u.email}</td><td>{u.phone||'-'}</td><td className="capitalize">{u.role}</td>
                <td className="text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
