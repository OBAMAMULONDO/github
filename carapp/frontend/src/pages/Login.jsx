import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Car } from 'lucide-react';

export default function Login() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const onSubmit = async (d) => {
    try {
      const u = await login(d);
      toast.success('Welcome back!');
      navigate(loc.state?.from || (u.role === 'customer' ? '/' : '/admin'));
    } catch (e) { toast.error(e.response?.data?.message || 'Login failed'); }
  };
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="card p-8">
        <div className="flex flex-col items-center mb-6">
          <Car className="text-brand-600 w-10 h-10"/>
          <h1 className="mt-2 text-2xl font-bold text-slate-800">Sign in</h1>
          <p className="text-sm text-slate-500">Welcome back to DriveGo</p>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <input className="input" placeholder="Email" {...register('email', { required: true })} />
          <input type="password" className="input" placeholder="Password" {...register('password', { required: true })}/>
          <button className="btn-primary w-full" disabled={isSubmitting}>Sign in</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          New here? <Link to="/register" className="text-brand-600 font-medium hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
