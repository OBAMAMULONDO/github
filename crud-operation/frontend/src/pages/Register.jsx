import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faLock, faCubes } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Register() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { register: signUp } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await signUp(data);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white p-4">
      <div className="card w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="h-12 w-12 rounded-xl bg-brand-600 text-white flex items-center justify-center text-xl">
            <FontAwesomeIcon icon={faCubes} />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-slate-800">Create an account</h1>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Field icon={faUser} label="Name" error={errors.name?.message}>
            <input className="input pl-10" {...register('name', { required: 'Name required', minLength: { value: 2, message: 'Too short' } })} />
          </Field>
          <Field icon={faEnvelope} label="Email" error={errors.email?.message}>
            <input className="input pl-10" {...register('email', { required: 'Email required' })} />
          </Field>
          <Field icon={faLock} label="Password" error={errors.password?.message}>
            <input type="password" className="input pl-10" {...register('password', { required: 'Password required', minLength: { value: 6, message: 'Min 6 chars' } })} />
          </Field>
          <button className="btn-primary w-full" disabled={isSubmitting}>Create account</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Field({ icon, label, error, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative mt-1">
        <FontAwesomeIcon icon={icon} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        {children}
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
