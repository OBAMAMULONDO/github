import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faMoon, faSun, faRightFromBracket, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center px-4 sm:px-6 sticky top-0 z-20">
      <button onClick={onMenu} className="lg:hidden text-slate-600 dark:text-slate-300 mr-3">
        <FontAwesomeIcon icon={faBars} />
      </button>
      <div className="relative hidden md:block flex-1 max-w-md">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="input pl-10" placeholder="Search…" />
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button onClick={toggle} className="btn-secondary !px-3" title="Toggle theme">
          <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-semibold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="hidden sm:block text-sm">
            <div className="font-medium text-slate-800 dark:text-slate-100">{user?.name}</div>
            <div className="text-xs text-slate-500 capitalize">{user?.role}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-secondary" title="Logout">
          <FontAwesomeIcon icon={faRightFromBracket} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
