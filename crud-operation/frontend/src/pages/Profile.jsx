import { User, Mail, Shield, CheckCircle, Lock } from "lucide-react";

export default function Profile() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
            <User size={40} className="text-slate-500" />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl text-slate-900">
              John Doe
            </h1>

            <p className="text-slate-500 text-sm mt-1">
              Manage your account information and security settings
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm">
                Admin
              </span>

              <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm flex items-center gap-1">
                <CheckCircle size={14} />
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl text-slate-900 mb-6">
          Account Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Info
            icon={<User size={18} />}
            label="Full Name"
            value="John Doe"
          />

          <Info
            icon={<Mail size={18} />}
            label="Email Address"
            value="john.doe@example.com"
          />

          <Info
            icon={<Shield size={18} />}
            label="Role"
            value="Admin"
          />

          <Info
            icon={<CheckCircle size={18} />}
            label="Account Status"
            value="Active"
          />
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="text-slate-700" size={22} />
          <h2 className="text-xl text-slate-900">
            Change Password
          </h2>
        </div>

        <form className="space-y-5 max-w-xl">
          <div>
            <label className="block text-sm text-slate-700 mb-2">
              Current Password
            </label>

            <input
              type="password"
              placeholder="Enter current password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-2">
              New Password
            </label>

            <input
              type="password"
              placeholder="Enter new password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-slate-900 text-white text-sm hover:bg-slate-800 transition"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50">
      <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
        {icon}
        <span>{label}</span>
      </div>

      <div className="text-slate-900 text-sm">
        {value || "-"}
      </div>
    </div>
  );
}