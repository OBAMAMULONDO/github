import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-white">
      <div className="w-full max-w-md p-8 border border-slate-200 rounded-3xl shadow-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl text-slate-800 mb-2">Forgot password</h1>
          <p className="text-sm text-slate-500">
            Enter your email and we'll send a reset link
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm text-slate-700 mb-2">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-slate-900 text-white text-sm hover:bg-slate-800 transition"
          >
            Send reset link
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <Link 
            to="/login" 
            className="text-sm text-blue-600 hover:text-blue-700 transition"
          >
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}