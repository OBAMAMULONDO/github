import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userApi } from '../api';

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  useEffect(() => { userApi.get(id).then(({ data }) => setUser(data)); }, [id]);
  if (!user) return <div>Loading…</div>;
  const base = import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:5000';

  return (
    <div className="max-w-2xl">
      <div className="card p-6">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-2xl font-bold overflow-hidden">
            {user.avatar ? <img src={`${base}${user.avatar}`} alt="" className="h-full w-full object-cover" /> : user.name[0]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{user.name}</h1>
            <p className="text-slate-500">{user.email}</p>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <Info label="Role" value={user.role} />
          <Info label="Status" value={user.status} />
          <Info label="Joined" value={new Date(user.created_at).toLocaleDateString()} />
          <Info label="Last login" value={user.last_login_at ? new Date(user.last_login_at).toLocaleString() : '—'} />
        </dl>
        <div className="mt-6 flex gap-2">
          <Link to={`/users/${user.id}/edit`} className="btn-primary">Edit</Link>
          <Link to="/users" className="btn-secondary">Back</Link>
        </div>
      </div>
    </div>
  );
}
function Info({ label, value }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-800 dark:text-slate-100 capitalize">{value}</dd>
    </div>
  );
}
