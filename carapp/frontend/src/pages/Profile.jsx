import { useAuth } from '../contexts/AuthContext.jsx';
import { useState } from 'react';
import { users } from '../api';
import { toast } from 'react-toastify';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [file, setFile] = useState(null);
  const [type, setType] = useState('license');

  const upload = async (e) => {
    e.preventDefault();
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('type', type);
    try {
      const { data } = await users.uploadDocument(fd);
      setUser(data); toast.success('Document uploaded'); setFile(null);
    } catch (e) { toast.error(e.response?.data?.message || 'Upload failed'); }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-slate-800">My Profile</h1>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <Info label="Name" value={user?.name} />
          <Info label="Email" value={user?.email} />
          <Info label="Phone" value={user?.phone || '—'} />
          <Info label="Role" value={user?.role} />
        </dl>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-slate-800 mb-3">Upload document</h2>
        <form onSubmit={upload} className="flex flex-wrap items-center gap-2">
          <select className="input max-w-xs" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="license">Driver's License</option>
            <option value="id">ID / Passport</option>
            <option value="insurance">Insurance</option>
          </select>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button className="btn-primary">Upload</button>
        </form>
      </div>
    </div>
  );
}
function Info({ label, value }) {
  return <div><dt className="text-slate-500">{label}</dt><dd className="font-medium capitalize">{value}</dd></div>;
}
