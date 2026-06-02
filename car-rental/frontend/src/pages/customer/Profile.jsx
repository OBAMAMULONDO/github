import { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', address: user.address || '', licenseNumber: user.licenseNumber || '' });
  const save = async () => {
    try { await api.put('/users/me', form); toast.success('Profile updated'); }
    catch { toast.error('Failed to update'); }
  };
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <div className="card p-6 space-y-3">
        {['name','phone','address','licenseNumber'].map(k => (
          <label key={k} className="block text-sm capitalize">{k}
            <input className="input mt-1" value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})}/>
          </label>
        ))}
        <button className="btn-primary" onClick={save}>Save changes</button>
      </div>
    </div>
  );
}
