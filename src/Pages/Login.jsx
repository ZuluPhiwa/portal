import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/manzini-logo.jpg'; 

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      console.log('Login attempt:', { email, password });
      navigate('/dashboard');
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-950 flex items-center justify-center p-4 antialiased">
      <div className="w-full max-w-md relative">
        
        {/* Subtle decorative background blur behind the form */}
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>

        {/* Header Section */}
        <div className="text-center mb-8 relative">
          <div className="flex justify-center mb-4">
            <div className="bg-white/5 backdrop-blur-md p-3 rounded-3xl border border-white/10 shadow-xl">
              <img 
                src={logo} 
                alt="Manzini Central High School Logo" 
                className="h-24 w-auto object-contain"
              />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Manzini Central High</h1>
          <p className="text-amber-400 font-semibold text-xs tracking-wider uppercase mt-1">Student Portal</p>
        </div>

        {/* Login Card Container */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100/80">
          <div className="px-8 pt-8 pb-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900">Welcome Back</h2>
              <p className="text-xs text-slate-500 mt-1">Sign in to review your profile particulars and school performance.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm placeholder:text-slate-400"
                  placeholder="student@manzinicentral.edu.sz"
                />
              </div>

              {/* Password Field */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Password</label>
                  <a href="#" className="text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:underline">Forgot?</a>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm placeholder:text-slate-400"
                  placeholder="••••••••"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-800 hover:bg-emerald-950 disabled:bg-emerald-800/50 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transform active:scale-[0.99] transition-all text-sm mt-2 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          </div>

          {/* Card Footer Toggling to Register */}
          <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?{' '}
              <Link to="/register" className="text-emerald-800 font-bold hover:text-emerald-950 hover:underline transition">
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Subtext */}
        <p className="text-center text-emerald-200/60 text-xs mt-8 tracking-wide">
          &copy; {new Date().getFullYear()} Manzini Central High School &bull; It Is Possible
        </p>
      </div>
    </div>
  );
};

export default Login;