import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await login(form.email, form.password); toast.success('Welcome back!'); nav('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Login failed'); }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Sign in</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="input" type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/>
          <input className="input" type="password" placeholder="Password" required value={form.password} onChange={e => setForm({...form,password:e.target.value})}/>
          <button className="btn-primary w-full" disabled={loading}>{loading?'...':'Sign in'}</button>
        </form>
        <p className="text-sm text-slate-600 mt-4 text-center">No account? <Link className="text-brand-700" to="/register">Sign up</Link></p>
        <p className="text-xs text-slate-400 mt-4 text-center">Demo: admin@rental.com / Admin@123</p>
      </div>
    </div>
  );
}
