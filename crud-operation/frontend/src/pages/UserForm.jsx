import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userApi } from '../api';

export default function UserForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { name: '', email: '', password: '', role_id: 3, status: 'active' },
  });

  useEffect(() => {
    if (!isEdit) return;
    userApi.get(id).then(({ data }) => {
      reset({ name: data.name, email: data.email, role_id: data.role_id, status: data.status });
      if (data.avatar) setPreview(`${import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:5000'}${data.avatar}`);
    });
  }, [id, isEdit, reset]);

  const file = watch('avatar');
  useEffect(() => {
    if (file && file[0]) setPreview(URL.createObjectURL(file[0]));
  }, [file]);

  const onSubmit = async (vals) => {
    const fd = new FormData();
    Object.entries(vals).forEach(([k, v]) => {
      if (k === 'avatar' && v && v[0]) fd.append('avatar', v[0]);
      else if (k !== 'avatar' && v !== '' && v != null) fd.append(k, v);
    });
    try {
      if (isEdit) await userApi.update(id, fd); else await userApi.create(fd);
      toast.success(isEdit ? 'Updated' : 'Created');
      navigate('/users');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Save failed');
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
        {isEdit ? 'Edit User' : 'New User'}
      </h1>
      <form className="card p-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-slate-100 overflow-hidden flex items-center justify-center text-slate-400">
            {preview ? <img src={preview} alt="" className="h-full w-full object-cover" /> : 'No image'}
          </div>
          <input type="file" accept="image/*" {...register('avatar')} />
        </div>
        <Row label="Name"><input className="input" {...register('name', { required: true })} /></Row>
        <Row label="Email"><input className="input" {...register('email', { required: true })} /></Row>
        <Row label={isEdit ? 'New Password (optional)' : 'Password'}>
          <input type="password" className="input" {...register('password', { required: !isEdit, minLength: isEdit ? 0 : 6 })} />
        </Row>
        <div className="grid grid-cols-2 gap-4">
          <Row label="Role">
            <select className="input" {...register('role_id', { valueAsNumber: true })}>
              <option value={1}>Admin</option>
              <option value={2}>Manager</option>
              <option value={3}>User</option>
            </select>
          </Row>
          <Row label="Status">
            <select className="input" {...register('status')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </Row>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
          <button className="btn-primary" disabled={isSubmitting}>{isEdit ? 'Save changes' : 'Create user'}</button>
        </div>
      </form>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
