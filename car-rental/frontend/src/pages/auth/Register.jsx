import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', phone:'' });
  const submit = async (e) => {
    e.preventDefault();
    try { await register(form); toast.success('Account created'); nav('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Registration failed'); }
  };
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Create account</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="input" placeholder="Full name" required value={form.name} onChange={e => setForm({...form,name:e.target.value})}/>
          <input className="input" type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/>
          <input className="input" placeholder="Phone" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})}/>
          <input className="input" type="password" placeholder="Password (6+ chars)" minLength={6} required value={form.password} onChange={e => setForm({...form,password:e.target.value})}/>
          <button className="btn-primary w-full">Create account</button>
        </form>
        <p className="text-sm text-slate-600 mt-4 text-center">Have an account? <Link className="text-brand-700" to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
