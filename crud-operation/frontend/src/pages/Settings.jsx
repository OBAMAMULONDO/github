import { useTheme } from '../contexts/ThemeContext.jsx';

export default function Settings() {
  const { theme, toggle } = useTheme();
  return (
    <div className="max-w-2xl">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Settings</h1>
        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 py-4">
          <div>
            <div className="font-medium text-slate-800 dark:text-slate-100">Appearance</div>
            <div className="text-sm text-slate-500">Switch between light and dark mode.</div>
          </div>
          <button className="btn-secondary capitalize" onClick={toggle}>{theme} mode</button>
        </div>
      </div>
    </div>
  );
}
