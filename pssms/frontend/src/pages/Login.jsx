import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@pssms.com');
  const [password, setPassword] = useState('Admin@123');
  const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault(); setErr('');
    try { await login(email, password); nav('/'); }
    catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form onSubmit={submit} className="card w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center">PSSMS Login</h1>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <button className="btn w-full">Sign In</button>
        <p className="text-xs text-slate-500 text-center">Demo: admin@pssms.com / Admin@123</p>
      </form>
    </div>
  );
}
