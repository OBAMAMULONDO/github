import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCog, faBell, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

export default function Settings() {
  const settingsSections = [
    {
      id: 'appearance',
      title: 'Appearance',
      description: 'This application uses a clean light theme.',
      icon: faUserCog,
      iconBg: 'bg-indigo-50 text-indigo-500',
      control: (
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-medium">
          Light mode
        </span>
      )
    },
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Manage your email and in-app notification preferences.',
      icon: faBell,
      iconBg: 'bg-amber-50 text-amber-500',
      control: (
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-400 text-sm font-medium cursor-not-allowed opacity-60">
          <span>Coming soon</span>
        </button>
      )
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Configure security settings and session preferences.',
      icon: faShieldAlt,
      iconBg: 'bg-emerald-50 text-emerald-500',
      control: (
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-400 text-sm font-medium cursor-not-allowed opacity-60">
          <span>Coming soon</span>
        </button>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gray-50 text-gray-500 flex items-center justify-center">
              <FontAwesomeIcon icon={faUserCog} className="text-lg" />
            </div>
            <div>
              <h1 className="text-3xl font-light text-gray-900 tracking-tight">Settings</h1>
              <p className="text-sm text-gray-400 mt-1 font-normal">Manage your application preferences</p>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-3">
          {settingsSections.map((section) => (
            <div
              key={section.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-xl ${section.iconBg} flex items-center justify-center`}>
                    <FontAwesomeIcon icon={section.icon} className="text-base" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{section.title}</div>
                    <div className="text-sm text-gray-400 mt-0.5 max-w-md">{section.description}</div>
                  </div>
                </div>
                <div>{section.control}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Card */}
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">About</div>
              <div className="text-sm text-gray-400 mt-1">
                Your preferences are saved locally and synced across sessions.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}