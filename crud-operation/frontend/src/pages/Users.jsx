import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userApi } from '../api';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlus, 
  faPenToSquare, 
  faTrash, 
  faEye, 
  faMagnifyingGlass,
  faUser,
  faUsers,
  faEnvelope,
  faUserTag,
  faCircle
} from '@fortawesome/free-solid-svg-icons';
import Pagination from '../components/Pagination.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function Users() {
  const [data, setData] = useState({ data: [], page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { 
      setData(await userApi.list({ page, limit: 10, search })); 
    } catch (error) {
      toast.error('Failed to load users');
    } finally { 
      setLoading(false); 
    }
  };
  
  useEffect(() => { load(); }, [page, search]);

  const askDelete = (id) => setConfirm({
    type: 'one', id,
    title: 'Delete user?',
    message: 'This user will be soft-deleted.',
    onConfirm: async () => { 
      await userApi.remove(id); 
      toast.success('User deleted successfully'); 
      setConfirm(null); 
      load(); 
    }
  });
  
  const askBulk = () => setConfirm({
    type: 'many',
    title: `Delete ${selected.length} users?`,
    message: 'Selected users will be soft-deleted.',
    onConfirm: async () => { 
      await userApi.bulkRemove(selected); 
      toast.success(`${selected.length} users deleted`); 
      setSelected([]); 
      setConfirm(null); 
      load(); 
    }
  });

  const toggleAll = (e) => setSelected(e.target.checked ? data.data.map((u) => u.id) : []);
  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  // Stats
  const stats = {
    total: data.data.length,
    active: data.data.filter(u => u.status === 'active').length,
    admins: data.data.filter(u => u.role === 'admin').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">User Management</p>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
          <FontAwesomeIcon icon={faUsers} className="text-indigo-500 text-xl" />
          Users
        </h1>
        <p className="text-sm text-gray-500 mt-1">Manage and monitor all system users</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Total Users</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faUsers} className="text-indigo-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Active Users</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faCircle} className="text-emerald-500 text-sm" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Administrators</p>
              <p className="text-2xl font-bold text-purple-600">{stats.admins}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faUserTag} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input 
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-gray-50/50 text-gray-700 placeholder:text-gray-400"
                placeholder="Search by name or email..." 
                value={search}
                onChange={(e) => { setPage(1); setSearch(e.target.value); }} 
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            {selected.length > 0 && (
              <button 
                className="px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-xl transition flex items-center gap-2 shadow-sm"
                onClick={askBulk}
              >
                <FontAwesomeIcon icon={faTrash} className="text-sm" /> 
                Delete ({selected.length})
              </button>
            )}
            <Link to="/users/new" className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-medium rounded-xl transition flex items-center gap-2 shadow-sm">
              <FontAwesomeIcon icon={faPlus} className="text-sm" /> 
              New User
            </Link>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="p-4 w-10">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    onChange={toggleAll} 
                    checked={selected.length === data.data.length && data.data.length > 0} 
                  />
                </th>
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <FontAwesomeIcon icon={faUser} className="mr-1" /> Name
                </th>
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <FontAwesomeIcon icon={faEnvelope} className="mr-1" /> Email
                </th>
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <FontAwesomeIcon icon={faUserTag} className="mr-1" /> Role
                </th>
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <FontAwesomeIcon icon={faCircle} className="mr-1" /> Status
                </th>
                <th className="p-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="p-4">
                    <div className="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
                  </td>
                </tr>
              ))}
              
              {!loading && data.data.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <FontAwesomeIcon icon={faUsers} className="text-4xl text-gray-300" />
                      <p className="text-gray-500">No users found</p>
                      <Link to="/users/new" className="text-indigo-600 text-sm hover:underline">Create your first user</Link>
                    </div>
                  </td>
                </tr>
              )}
              
              {!loading && data.data.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition">
                  <td className="p-4">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      checked={selected.includes(u.id)} 
                      onChange={() => toggle(u.id)} 
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600">{u.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      u.role === 'admin' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      u.status === 'active' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link 
                        to={`/users/${u.id}`} 
                        className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                        title="View"
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </Link>
                      <Link 
                        to={`/users/${u.id}/edit`} 
                        className="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                        title="Edit"
                      >
                        <FontAwesomeIcon icon={faPenToSquare} />
                      </Link>
                      <button 
                        onClick={() => askDelete(u.id)} 
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6">
        <Pagination page={data.page} pages={data.pages} onPage={setPage} />
      </div>

      {/* Confirm Modal */}
      <ConfirmModal open={!!confirm} {...(confirm || {})} onCancel={() => setConfirm(null)} />
    </div>
  );
}