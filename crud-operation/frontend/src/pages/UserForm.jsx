import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userApi } from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faKey, faUserTag, faCircleCheck, faSave, faTimes, faUpload, faTrash, faSpinner } from '@fortawesome/free-solid-svg-icons';

export default function UserForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { name: '', email: '', password: '', role_id: 3, status: 'active' },
  });

  useEffect(() => {
    if (!isEdit) return;
    userApi.get(id).then(({ data }) => {
      reset({ name: data.name, email: data.email, role_id: data.role_id, status: data.status });
      if (data.avatar) {
        const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
        setPreview(`${base}${data.avatar}`);
      }
    }).catch(() => {
      toast.error('Failed to load user data');
      navigate('/users');
    });
  }, [id, isEdit, reset, navigate]);

  const file = watch('avatar');
  useEffect(() => {
    if (file && file[0]) {
      const url = URL.createObjectURL(file[0]);
      setPreview(url);
      setAvatarFile(file[0]);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  const onSubmit = async (vals) => {
    const fd = new FormData();
    Object.entries(vals).forEach(([k, v]) => {
      if (k === 'avatar' && avatarFile) {
        fd.append('avatar', avatarFile);
      } else if (k !== 'avatar' && v !== '' && v != null) {
        fd.append(k, v);
      }
    });
    
    try {
      if (isEdit) {
        await userApi.update(id, fd);
      } else {
        await userApi.create(fd);
      }
      toast.success(isEdit ? 'User updated successfully' : 'User created successfully');
      navigate('/users');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Save failed');
    }
  };

  const removeAvatar = () => {
    setPreview(null);
    setAvatarFile(null);
    // Reset the file input
    const input = document.getElementById('avatar-input');
    if (input) input.value = '';
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gray-50 text-gray-500 flex items-center justify-center">
              <FontAwesomeIcon icon={faUser} className="text-lg" />
            </div>
            <div>
              <h1 className="text-3xl font-light text-gray-900 tracking-tight">
                {isEdit ? 'Edit User' : 'New User'}
              </h1>
              <p className="text-sm text-gray-400 mt-1 font-normal">
                {isEdit ? 'Update user information' : 'Create a new user account'}
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <form className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden" onSubmit={handleSubmit(onSubmit)}>
          {/* Avatar Section */}
          <div className="p-6 border-b border-gray-50">
            <label className="text-sm font-medium text-gray-700 mb-3 block">Profile Picture</label>
            <div className="flex items-center gap-5">
              <div className="h-24 w-24 rounded-full bg-gray-50 border border-gray-100 overflow-hidden flex items-center justify-center text-gray-400">
                {preview ? (
                  <img src={preview} alt="Avatar preview" className="h-full w-full object-cover" />
                ) : (
                  <FontAwesomeIcon icon={faUser} className="text-3xl text-gray-300" />
                )}
              </div>
              <div className="flex gap-2">
                <label className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 text-sm hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer">
                  <FontAwesomeIcon icon={faUpload} className="text-gray-400 text-xs" />
                  <span>Upload</span>
                  <input
                    id="avatar-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register('avatar')}
                  />
                </label>
                {preview && (
                  <button
                    type="button"
                    onClick={removeAvatar}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-red-200 rounded-xl text-red-500 text-sm hover:bg-red-50 hover:border-red-300 transition-all"
                  >
                    <FontAwesomeIcon icon={faTrash} className="text-xs" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">Recommended: Square image, at least 200x200px</p>
          </div>

          {/* Form Fields */}
          <div className="p-6 space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Full Name <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <FontAwesomeIcon icon={faUser} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-200 transition-all text-gray-700 text-sm bg-white"
                  placeholder="Enter full name"
                  {...register('name', { required: true })}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Email Address <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <FontAwesomeIcon icon={faEnvelope} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-200 transition-all text-gray-700 text-sm bg-white"
                  placeholder="user@example.com"
                  {...register('email', { required: true })}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                {isEdit ? 'New Password (optional)' : 'Password'} {!isEdit && <span className="text-red-400">*</span>}
              </label>
              <div className="relative">
                <FontAwesomeIcon icon={faKey} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-200 transition-all text-gray-700 text-sm bg-white"
                  placeholder={isEdit ? 'Leave blank to keep current password' : 'Enter password (min. 6 characters)'}
                  {...register('password', { 
                    required: !isEdit, 
                    minLength: isEdit ? 0 : 6 
                  })}
                />
              </div>
              {isEdit && (
                <p className="text-xs text-gray-400 mt-1.5">Leave blank to keep current password unchanged</p>
              )}
            </div>

            {/* Role and Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  <FontAwesomeIcon icon={faUserTag} className="mr-2 text-gray-400 text-xs" />
                  Role
                </label>
                <select
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-200 transition-all text-gray-700 text-sm bg-white"
                  {...register('role_id', { valueAsNumber: true })}
                >
                  <option value={1}>Admin</option>
                  <option value={2}>Manager</option>
                  <option value={3}>User</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="mr-2 text-gray-400 text-xs" />
                  Status
                </label>
                <select
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-200 transition-all text-gray-700 text-sm bg-white"
                  {...register('status')}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all"
              onClick={() => navigate(-1)}
            >
              <FontAwesomeIcon icon={faTimes} className="text-gray-400 text-xs" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <FontAwesomeIcon icon={faSpinner} spin className="text-gray-400" />
              ) : (
                <FontAwesomeIcon icon={faSave} className="text-gray-400 text-xs" />
              )}
              <span>{isSubmitting ? 'Saving...' : (isEdit ? 'Save Changes' : 'Create User')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}