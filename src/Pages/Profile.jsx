import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function Profile() {
  const [student, setStudent] = useState({
    name: "Sipho Dlamini",
    form: "Form 5 Science",
    admissionNo: "MCHS-2022-0482",
    email: "sipho.dlamini@manzinicentral.com",
    particulars: {
      dob: "14 May 2009",
      gender: "Male",
      guardian: "Thandi Dlamini (Mother)",
      phone: "+268 7604 1234",
    },
    address: {
      street: "Plot 42, Mandlenkhosi Road",
      city: "Manzini",
      country: "Eswatini"
    }
  });

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* Injecting our reusable sidebar pointing to profile active key */}
      <Sidebar activePage="profile" />

      {/* Profile workspace */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Local Header */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Account Settings</h1>
            <p className="text-xs text-slate-500 font-medium">Manage student parameters and contact options</p>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-6 md:p-8 max-w-4xl w-full mx-auto space-y-6">
          
          {/* Identity Shield Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="h-32 bg-linear-to-r from-emerald-800 to-emerald-950 relative">
              <div className="absolute -bottom-10 left-8">
                <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-md">
                  <div className="w-full h-full bg-amber-50 rounded-xl border border-amber-300 flex items-center justify-center font-bold text-emerald-800 text-2xl">
                    SD
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-14 pb-6 px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
                <p className="text-sm font-semibold text-emerald-600 mt-0.5">{student.form}</p>
                <p className="text-xs text-slate-400 mt-1">ID: {student.admissionNo}</p>
              </div>
              <button className="bg-emerald-800 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl text-xs tracking-wide shadow-sm transition">
                Change Photo
              </button>
            </div>
          </div>

          {/* Detailed Specifications Forms Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Particulars Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase border-b border-slate-50 pb-2">
                Personal Particulars
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Full Legal Name</label>
                  <input type="text" disabled value={student.name} className="w-full bg-slate-50 text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 cursor-not-allowed" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Email Address</label>
                  <input type="email" disabled value={student.email} className="w-full bg-slate-50 text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 cursor-not-allowed" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Date of Birth</label>
                    <input type="text" disabled value={student.particulars.dob} className="w-full bg-slate-50 text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Gender</label>
                    <input type="text" disabled value={student.particulars.gender} className="w-full bg-slate-50 text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 cursor-not-allowed" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Primary Guardian / Next of Kin</label>
                  <input type="text" defaultValue={student.particulars.guardian} className="w-full text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 focus:outline-none focus:border-emerald-600 transition" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Contact Phone</label>
                  <input type="text" defaultValue={student.particulars.phone} className="w-full text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 focus:outline-none focus:border-emerald-600 transition" />
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase border-b border-slate-50 pb-2">
                  Residential Address
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Street Address / Area</label>
                    <input type="text" defaultValue={student.address.street} className="w-full text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 focus:outline-none focus:border-emerald-600 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">City / Town</label>
                    <input type="text" defaultValue={student.address.city} className="w-full text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 focus:outline-none focus:border-emerald-600 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Country</label>
                    <input type="text" disabled value={student.address.country} className="w-full bg-slate-50 text-slate-700 px-3 py-2 rounded-lg text-sm border border-slate-200 cursor-not-allowed" />
                  </div>
                </div>
              </div>

              {/* Save changes footer action */}
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button type="button" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition">
                  Save Particulars
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}