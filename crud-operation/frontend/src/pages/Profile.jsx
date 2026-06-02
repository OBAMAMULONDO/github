import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';
import { authApi } from '../api';

export default function Profile() {
  const { user } = useAuth();
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    try { await authApi.changePassword(data); toast.success('Password changed'); reset(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">My Profile</h1>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Name" value={user?.name} />
          <Info label="Email" value={user?.email} />
          <Info label="Role" value={user?.role} />
          <Info label="Status" value={user?.status} />
        </div>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Change Password</h2>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <input type="password" className="input" placeholder="Current password" {...register('currentPassword', { required: true })} />
          <input type="password" className="input" placeholder="New password" {...register('newPassword', { required: true, minLength: 6 })} />
          <button className="btn-primary">Update password</button>
        </form>
      </div>
    </div>
  );
}
function Info({ label, value }) {
  return <div><div className="text-slate-500">{label}</div><div className="font-medium capitalize">{value}</div></div>;
}
