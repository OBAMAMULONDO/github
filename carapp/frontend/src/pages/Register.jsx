import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Car } from 'lucide-react';

export default function Register() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const onSubmit = async (d) => {
    try { await signUp(d); toast.success('Account created'); navigate('/'); }
    catch (e) { toast.error(e.response?.data?.message || 'Registration failed'); }
  };
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="card p-8">
        <div className="flex flex-col items-center mb-6">
          <Car className="text-brand-600 w-10 h-10"/>
          <h1 className="mt-2 text-2xl font-bold text-slate-800">Create your account</h1>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <input className="input" placeholder="Full name" {...register('name', { required: true, minLength: 2 })}/>
          <input className="input" placeholder="Email" {...register('email', { required: true })}/>
          <input className="input" placeholder="Phone (optional)" {...register('phone')}/>
          <input type="password" className="input" placeholder="Password (min 6 chars)" {...register('password', { required: true, minLength: 6 })}/>
          <button className="btn-primary w-full" disabled={isSubmitting}>Sign up</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Have an account? <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
