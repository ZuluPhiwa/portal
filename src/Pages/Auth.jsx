import React, { useState } from 'react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [profileImg, setProfileImg] = useState(null);
  
  // Form States
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Handle image upload preview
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
    console.log(isLogin ? "Logging in..." : "Registering...", formData);
    // Authentication logic goes here
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 antialiased ">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-5xl w-full min-h-[650px] grid md:grid-cols-2 transition-all duration-500 ease-in-out">
        
        {/* Left Side: Modern Academic Hero Panel */}
        <div className="hidden md:flex flex-col justify-between bg-linear-to-br from-blue-700 via-indigo-800 to-slate-900 p-12 text-white relative overflow-hidden">
          {/* Decorative subtle background shapes */}
          <div className="absolute top-[-20%] right-[-20%] w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 rounded-full bg-indigo-500/10 blur-xl pointer-events-none"></div>

          <div>
            <span className="inline-block bg-white/10 backdrop-blur-md text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full border border-white/20">
              Portal v1.0
            </span>
            <h1 className="text-3xl font-extrabold mt-6 tracking-tight leading-tight">
              Manzini Central <br />High School
            </h1>
            <p className="text-indigo-200 mt-2 text-sm font-medium">
              Schoolwork & Performance Tracking System
            </p>
          </div>

          <div className="space-y-4">
            <blockquote className="text-lg italic font-light text-slate-100">
              "Knowledge, Integrity, and Academic Excellence."
            </blockquote>
            <div className="h-1 w-12 bg-indigo-400 rounded-full"></div>
          </div>

          <div className="text-xs text-indigo-300">
            &copy; {new Date().getFullYear()} Manzini Central High. All rights reserved.
          </div>
        </div>

        {/* Right Side: Dynamic Form Container */}
        <div className="p-8 sm:p-12 md:p-10 lg:p-14 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                {isLogin ? 'Welcome back!' : 'Create your account'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {isLogin 
                  ? 'Sign in to monitor your classes, performance, and details.' 
                  : 'Fill in your parameters to get started.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Registration Specific Fields: Name, Grade & Avatar */}
              {!isLogin && (
                <>
                  {/* Profile Picture Uploader */}
                  <div className="flex items-center space-x-4 mb-2 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="relative group w-16 h-16 rounded-full bg-slate-200 border-2 border-indigo-500 overflow-hidden flex items-center justify-center shrink-0">
                      {profileImg ? (
                        <img src={profileImg} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-slate-700 cursor-pointer hover:text-indigo-600 transition">
                        <span>Upload Profile Picture</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleImageChange} 
                          className="hidden" 
                        />
                      </label>
                      <p className="text-[11px] text-slate-400 mt-0.5">JPG or PNG. Max 2MB.</p>
                    </div>
                  </div>

                  {/* Full Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Sipho Dlamini"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-slate-700 placeholder:text-slate-400"
                    />
                  </div>

                  {/* Grade Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Grade / Form</label>
                    <select
                      name="grade"
                      required
                      value={formData.grade}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-slate-700 bg-white"
                    >
                      <option value="" disabled>Select your grade</option>
                      <option value="Form 1">Form 1</option>
                      <option value="Form 2">Form 2</option>
                      <option value="Form 3">Form 3</option>
                      <option value="Form 4">Form 4</option>
                      <option value="Form 5">Form 5</option>
                    </select>
                  </div>
                </>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="student@manzinicentral.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-slate-700 placeholder:text-slate-400"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Password</label>
                  {isLogin && (
                    <a href="#" className="text-xs font-medium text-indigo-600 hover:underline">Forgot?</a>
                  )}
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-slate-700 placeholder:text-slate-400"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transform active:scale-[0.98] transition-all text-sm mt-2"
              >
                {isLogin ? 'Sign In' : 'Register Account'}
              </button>
            </form>

            {/* Toggle Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                {isLogin ? "Don't have an account yet?" : 'Already have an account?'}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-1.5 font-semibold text-indigo-600 hover:text-indigo-500 hover:underline transition focus:outline-none"
                >
                  {isLogin ? 'Register here' : 'Sign in instead'}
                </button>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}