import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', phone: '' });
  const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    try { await register(f); nav('/'); }
    catch (e) { setErr(e.response?.data?.error || 'Failed'); }
  };
  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-12 bg-white dark:bg-slate-800 p-6 rounded shadow space-y-3">
      <h1 className="text-xl font-bold">Create account</h1>
      {err && <p className="text-red-500 text-sm">{err}</p>}
      {['name','email','phone','password'].map(k => (
        <input key={k} type={k==='password'?'password':'text'} placeholder={k}
          className="w-full p-2 rounded border dark:bg-slate-700"
          value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>
      ))}
      <button className="w-full bg-blue-600 text-white py-2 rounded">Register</button>
    </form>
  );
}
