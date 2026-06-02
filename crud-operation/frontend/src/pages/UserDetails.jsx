import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userApi } from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faUserTag, faCircleCheck, faCalendar, faClock, faArrowLeft, faPen, faSpinner } from '@fortawesome/free-solid-svg-icons';

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const { data } = await userApi.get(id);
        setUser(data);
        setError(null);
      } catch (err) {
        setError('Failed to load user details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

  if (loading) {
    return (
      <div className="min-h-screen bg-white p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-2xl p-12 shadow-sm">
            <div className="flex flex-col items-center justify-center gap-3">
              <FontAwesomeIcon icon={faSpinner} spin className="text-gray-300 text-2xl" />
              <div className="text-sm text-gray-400">Loading user details...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-white p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-2xl p-12 shadow-sm text-center">
            <div className="text-gray-300 mb-2">
              <FontAwesomeIcon icon={faUser} className="text-3xl" />
            </div>
            <div className="text-sm text-gray-400">{error || 'User not found'}</div>
            <Link to="/users" className="inline-block mt-4 text-sm text-gray-500 hover:text-gray-700 underline">
              Back to Users
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const infoFields = [
    { label: 'Role', value: user.role, icon: faUserTag, color: 'bg-amber-50 text-amber-500' },
    { label: 'Status', value: user.status, icon: faCircleCheck, color: 'bg-emerald-50 text-emerald-500' },
    { label: 'Joined', value: new Date(user.created_at).toLocaleDateString(), icon: faCalendar, color: 'bg-blue-50 text-blue-500' },
    { label: 'Last login', value: user.last_login_at ? new Date(user.last_login_at).toLocaleString() : '—', icon: faClock, color: 'bg-indigo-50 text-indigo-500' },
  ];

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
              <h1 className="text-3xl font-light text-gray-900 tracking-tight">User Details</h1>
              <p className="text-sm text-gray-400 mt-1 font-normal">View complete user information</p>
            </div>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="p-6 border-b border-gray-50">
            <div className="flex items-center gap-5">
              {/* Avatar */}
              <div className="h-20 w-20 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-2xl font-light overflow-hidden">
                {user.avatar ? (
                  <img src={`${base}${user.avatar}`} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="uppercase">{user.name?.charAt(0) || <FontAwesomeIcon icon={faUser} />}</span>
                )}
              </div>
              
              {/* User Info */}
              <div>
                <h2 className="text-xl font-medium text-gray-800">{user.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <FontAwesomeIcon icon={faEnvelope} className="text-gray-300 text-xs" />
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Details Grid */}
          <div className="p-6">
            <h3 className="font-medium text-gray-700 text-sm uppercase tracking-wide mb-4">Account Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {infoFields.map((field) => (
                <div key={field.label} className="flex items-start gap-3">
                  <div className={`h-8 w-8 rounded-lg ${field.color} flex items-center justify-center flex-shrink-0`}>
                    <FontAwesomeIcon icon={field.icon} className="text-sm" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">{field.label}</div>
                    <div className="font-medium text-gray-800 mt-0.5 capitalize">{field.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex gap-3">
            <Link
              to={`/users/${user.id}/edit`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              <FontAwesomeIcon icon={faPen} className="text-gray-400 text-xs" />
              <span>Edit User</span>
            </Link>
            <Link
              to="/users"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="text-gray-400 text-xs" />
              <span>Back to Users</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}