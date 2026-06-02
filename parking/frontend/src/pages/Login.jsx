import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    try { await login(f.email, f.password); nav('/'); }
    catch (e) { setErr(e.response?.data?.error || 'Login failed'); }
  };
  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-12 bg-white dark:bg-slate-800 p-6 rounded shadow space-y-3">
      <h1 className="text-xl font-bold">Sign in</h1>
      {err && <p className="text-red-500 text-sm">{err}</p>}
      <input className="w-full p-2 rounded border dark:bg-slate-700" placeholder="Email"
        value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
      <input type="password" className="w-full p-2 rounded border dark:bg-slate-700" placeholder="Password"
        value={f.password} onChange={e=>setF({...f,password:e.target.value})}/>
      <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      <p className="text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
    </form>
  );
}
