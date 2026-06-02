import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authApi } from '../api';

export default function ForgotPassword() {
  const { register, handleSubmit } = useForm();
  const onSubmit = async (data) => {
    try { await authApi.forgot(data); toast.success('Check your email'); }
    catch { toast.error('Request failed'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Forgot password</h1>
        <p className="text-sm text-slate-500 mb-6">Enter your email and we'll send a reset link.</p>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <input className="input" placeholder="you@example.com" {...register('email', { required: true })} />
          <button className="btn-primary w-full">Send reset link</button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="text-brand-600 hover:underline">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
