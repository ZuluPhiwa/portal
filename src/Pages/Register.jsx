import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/manzini-logo.jpg';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profileImg, setProfileImg] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Handle dynamic photo preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImg(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      console.log('Registration Data:', formData);
      // Simulating database storage or API call success
      navigate('/dashboard');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-950 flex items-center justify-center p-4 antialiased ">
      <div className="w-full max-w-md relative my-6">
        
        {/* Background decorative ambient glows */}
        <div className="absolute top-[-5%] right-[-10%] w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-5%] left-[-10%] w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>

        {/* Header Section */}
        <div className="text-center mb-6 relative">
          <div className="flex justify-center mb-3">
            <div className="bg-white/5 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-xl">
              <img 
                src={logo} 
                alt="Manzini Central High School Logo" 
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Join Manzini Central</h1>
          <p className="text-amber-400 font-semibold text-xs tracking-wider uppercase mt-1">Create Student Account</p>
        </div>

        {/* Form Registration Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100/80">
          <div className="px-8 pt-6 pb-5">
            
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Interactive Avatar Photo Picker */}
              <div className="flex items-center space-x-4 bg-slate-50 p-3 rounded-2xl border border-slate-100/80">
                <div className="relative w-14 h-14 rounded-full bg-slate-200 border-2 border-emerald-800 overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                  {profileImg ? (
                    <img src={profileImg} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-emerald-800 cursor-pointer hover:text-emerald-950 transition uppercase tracking-wider">
                    <span>Upload Profile Picture</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange} 
                      className="hidden" 
                    />
                  </label>
                  <p className="text-[11px] text-slate-400 mt-0.5">JPG or PNG formats preferred.</p>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm"
                  placeholder="e.g., Sipho Dlamini"
                />
              </div>

              {/* Grade Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Grade / Form</label>
                <select
                  name="grade"
                  required
                  value={formData.grade}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm appearance-none"
                >
                  <option value="" disabled>Select your form</option>
                  <option value="Form 1">Form 1</option>
                  <option value="Form 2">Form 2</option>
                  <option value="Form 3">Form 3</option>
                  <option value="Form 4">Form 4</option>
                  <option value="Form 5">Form 5</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm"
                  placeholder="student@manzinicentral.edu.sz"
                />
              </div>

              {/* Password Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Confirm</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-800 hover:bg-emerald-950 disabled:bg-emerald-800/50 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transform active:scale-[0.99] transition-all text-sm mt-2 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </>
                ) : (
                  <span>Register Account</span>
                )}
              </button>
            </form>
          </div>

          {/* Card Footer Toggling back to Login */}
          <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="text-emerald-800 font-bold hover:text-emerald-950 hover:underline transition">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Subtext */}
        <p className="text-center text-emerald-200/60 text-xs mt-6 tracking-wide">
          &copy; {new Date().getFullYear()} Manzini Central High School &bull; It Is Possible
        </p>
      </div>
    </div>
  );
};

export default Register;