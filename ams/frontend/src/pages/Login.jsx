import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin@12345');
  const { login } = useAuth();
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try { await login(email, password); nav('/'); toast.success('Welcome back'); }
    catch { toast.error('Invalid credentials'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">AssetTrack</h1>
        <p className="text-sm text-slate-500 mb-6">Sign in to your inventory dashboard</p>
        <label className="label">Email</label>
        <input className="input mb-4" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="label">Password</label>
        <input type="password" className="input mb-6" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn-primary w-full justify-center">Sign In</button>
      </form>
    </div>
  );
}
