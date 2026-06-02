import { useForm } from 'react-hook-form';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authApi } from '../api';

export default function ResetPassword() {
  const [sp] = useSearchParams();
  const { register, handleSubmit } = useForm({ defaultValues: { token: sp.get('token') || '' } });
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try { await authApi.reset(data); toast.success('Password reset'); navigate('/login'); }
    catch (e) { toast.error(e.response?.data?.message || 'Reset failed'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Reset password</h1>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <input className="input" placeholder="Reset token" {...register('token', { required: true })} />
          <input type="password" className="input" placeholder="New password" {...register('password', { required: true, minLength: 6 })} />
          <button className="btn-primary w-full">Reset</button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="text-brand-600 hover:underline">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
