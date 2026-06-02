import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Batches from './pages/Batches';
import Medicines from './pages/Medicines';

const linkBase = 'px-4 py-2 rounded-lg font-medium transition';
const linkClass = ({ isActive }) =>
  `${linkBase} ${isActive ? 'bg-med-primary text-white shadow' : 'text-med-ink hover:bg-white'}`;

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-med-primary text-white grid place-items-center font-bold text-lg">+</div>
            <div>
              <h1 className="text-lg font-bold text-med-ink">Pharmacy Expiry Monitor</h1>
              <p className="text-xs text-slate-500">Batch & medical supply control</p>
            </div>
          </div>
          <nav className="flex gap-2">
            <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
            <NavLink to="/batches" className={linkClass}>Batches</NavLink>
            <NavLink to="/medicines" className={linkClass}>Medicines</NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/batches" element={<Batches />} />
          <Route path="/medicines" element={<Medicines />} />
        </Routes>
      </main>
    </div>
  );
}
