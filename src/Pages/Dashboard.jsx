import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function Dashboard() {
  const [student] = useState({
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
    },
    attendance: {
      present: 62,
      absent: 3,
      excused: 1,
      percentage: 94
    },
    performance: [
      { subject: "Mathematics", grade: "A", score: 88, teacher: "Mr. Gamedze" },
      { subject: "English Language", grade: "B", score: 76, teacher: "Mrs. Nxumalo" },
      { subject: "SiSwati", grade: "A", score: 91, teacher: "Make Mdluli" },
      { subject: "Physics", grade: "A", score: 85, teacher: "Mr. Shongwe" },
      { subject: "Chemistry", grade: "C", score: 64, teacher: "Miss Tsabedze" },
      { subject: "Biology", grade: "B", score: 79, teacher: "Mr. Mamba" },
    ]
  });

  // Circle properties configuration
  const radius = 52;
  const circumference = 2 * Math.PI * radius; // Approx 326.7256
  const strokeDashoffset = circumference - (student.attendance.percentage / 100) * circumference;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      {/* Reusable System Sidebar */}
      <Sidebar />

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Navigation Flag */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Student Portal</h1>
            <p className="text-xs text-slate-500 font-medium">Term 1 Academic Overview</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">{student.name}</p>
              <p className="text-xs text-emerald-600 font-semibold">{student.form}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold flex items-center justify-center">
              SD
            </div>
          </div>
        </header>

        {/* Dashboard Dynamic Grid Layout */}
        <div className="p-6 md:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* ROW 1: Particulars Summary & Updated Attendance Ring */}
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Core Particulars Block */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 md:col-span-2 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-24 h-24 rounded-2xl bg-amber-50 border-2 border-amber-400 flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1 w-full grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                <div className="col-span-2">
                  <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{student.admissionNo}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Date of Birth</span>
                  <span className="font-medium text-slate-700">{student.particulars.dob}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Gender</span>
                  <span className="font-medium text-slate-700">{student.particulars.gender}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Emergency Contact</span>
                  <span className="font-medium text-slate-700">{student.particulars.guardian}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Phone Number</span>
                  <span className="font-medium text-slate-700">{student.particulars.phone}</span>
                </div>
              </div>
            </div>

            {/* Attendance Card with Centered SVG Progress Ring */}
            <div className="bg-linear-to-br from-emerald-800 to-emerald-950 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between relative overflow-hidden">
              <div className="text-center sm:text-left">
                <h3 className="text-sm font-bold tracking-wide uppercase text-emerald-300">Class Attendance</h3>
              </div>

              {/* Centered Progress Ring Construction */}
              <div className="flex justify-center items-center my-4 relative">
                <div className="w-32 h-32">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    {/* Background track circle */}
                    <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                    {/* Active dynamic filled gauge indicator */}
                    <circle 
                      cx="60" 
                      cy="60" 
                      r={radius} 
                      fill="none" 
                      stroke="#f59e0b" // System Gold matching brand parameters
                      strokeWidth="10"
                      strokeDasharray={circumference} 
                      strokeDashoffset={strokeDashoffset} 
                      strokeLinecap="round" 
                    />
                  </svg>
                </div>
                {/* Absolute Inner Percent Text block */}
                <div className="absolute text-center">
                  <p className="text-2xl font-black tracking-tight">{student.attendance.percentage}%</p>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-emerald-300">Rate</p>
                </div>
              </div>
              
              {/* Metric Meta Breakdowns */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-emerald-700/50 text-center">
                <div>
                  <span className="block text-[10px] text-emerald-300 uppercase font-semibold">Present</span>
                  <span className="text-sm font-bold">{student.attendance.present}d</span>
                </div>
                <div>
                  <span className="block text-[10px] text-emerald-300 uppercase font-semibold">Absent</span>
                  <span className="text-sm font-bold text-amber-300">{student.attendance.absent}d</span>
                </div>
                <div>
                  <span className="block text-[10px] text-emerald-300 uppercase font-semibold">Excused</span>
                  <span className="text-sm font-bold">{student.attendance.excused}d</span>
                </div>
              </div>
            </div>

          </div>

          {/* ROW 2: Subject Table Metrics & Resident Address Cards */}
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            
            {/* Academic Subject Performance Records */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden lg:col-span-2">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-900">Academic Breakdown</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-6">Subject</th>
                      <th className="py-3 px-6">Teacher</th>
                      <th className="py-3 px-6 text-center">Score</th>
                      <th className="py-3 px-6 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-medium">
                    {student.performance.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition">
                        <td className="py-3.5 px-6 font-bold text-slate-800">{item.subject}</td>
                        <td className="py-3.5 px-6 text-slate-500 text-xs">{item.teacher}</td>
                        <td className="py-3.5 px-6 text-center">
                          <span className="inline-block w-12 bg-slate-100 text-slate-800 rounded-md font-semibold text-xs py-1">
                            {item.score}%
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-center">
                          <span className={`inline-block font-bold px-2.5 py-0.5 rounded-full text-xs ${
                            item.grade === 'A' ? 'bg-green-50 text-green-700' :
                            item.grade === 'B' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {item.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Address Location Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
              <h3 className="font-bold text-slate-900 border-b border-slate-50 pb-3">Residential Address</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Physical Address</span>
                  <p className="font-medium text-slate-700">{student.address.street}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">City / Town</span>
                  <p className="font-medium text-slate-700">{student.address.city}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Country</span>
                  <p className="font-medium text-slate-700">{student.address.country}</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}