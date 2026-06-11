import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function AttendanceView() {
  // Adjusted statistical metric weights to exclude school weekends
  const [attendanceStats] = useState({
    percentage: 94,
    presentDays: 20, // Total actual school days present in May
    absentDays: 1,   // Actual school days unexcused absent in May
    excusedDays: 1,  // Actual school days excused absent in May
    totalSchoolDays: 22, // 31 days total - 9 weekend days = 22 actual learning days
  });

  // Incident log tracking historical anomalies during official school hours
  const [attendanceLog] = useState([
    { date: "14 May 2026", status: "Absent", session: "Full Day", reason: "Unexcused Absence", flag: "unexcused" },
    { date: "12 May 2026", status: "Excused", session: "Morning Session", reason: "Medical Appointment (Clinic Note)", flag: "excused" },
  ]);

  // Comprehensive structure for May 2026 
  // Status definitions: 1 = Present, 2 = Absent, 3 = Excused, 0 = Weekend (No school)
  const [mayCalendar] = useState([
    { day: 1, status: 1 }, // Friday
    { day: 2, status: 0 }, { day: 3, status: 0 }, // Weekend
    { day: 4, status: 1 }, { day: 5, status: 1 }, { day: 6, status: 1 }, { day: 7, status: 1 }, { day: 8, status: 1 },
    { day: 9, status: 0 }, { day: 10, status: 0 }, // Weekend
    { day: 11, status: 1 }, { day: 12, status: 3 }, { day: 13, status: 1 }, { day: 14, status: 2 }, { day: 15, status: 1 },
    { day: 16, status: 0 }, { day: 17, status: 0 }, // Weekend
    { day: 18, status: 1 }, { day: 19, status: 1 }, { day: 20, status: 1 }, { day: 21, status: 1 }, { day: 22, status: 1 },
    { day: 23, status: 0 }, { day: 24, status: 0 }, // Weekend
    { day: 25, status: 1 }, { day: 26, status: 1 }, { day: 27, status: 1 }, { day: 28, status: 1 }, { day: 29, status: 1 },
    { day: 30, status: 0 }, { day: 31, status: 0 } // Weekend
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex  text-slate-800">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Navigation Row Header */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Attendance Tracker</h1>
            <p className="text-xs text-slate-500 font-medium">Real-time daily roll call analytics</p>
          </div>
          <div className="bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-100 flex items-center space-x-2 text-xs font-bold">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Current Status: Present</span>
          </div>
        </header>

        {/* Dashboard Grid Workspace */}
        <div className="p-6 md:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Attendance Rate</span>
              <div className="flex items-baseline space-x-1 mt-1">
                <span className="text-3xl font-black text-emerald-800">{attendanceStats.percentage}%</span>
                <span className="text-xs font-semibold text-slate-500">
                  ({attendanceStats.presentDays}/{attendanceStats.totalSchoolDays} school days)
                </span>
              </div>
            </div>
            
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Days Present</span>
              <span className="text-3xl font-black text-slate-800 mt-1 block">{attendanceStats.presentDays}</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Unexcused Absences</span>
              <span className="text-3xl font-black text-rose-600 mt-1 block">{attendanceStats.absentDays}</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Excused Absences</span>
              <span className="text-3xl font-black text-amber-500 mt-1 block">{attendanceStats.excusedDays}</span>
            </div>
          </div>

          {/* Main Content Splitting layout Grid */}
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            
            {/* Calendar Sheet Map View Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2 space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-50 pb-3 gap-2">
                <div>
                  <h3 className="font-bold text-slate-900">May 2026 Calendar View</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Excludes official weekend periods</p>
                </div>
                {/* Descriptive Badge Legend */}
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-wide">
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-emerald-600"></span>
                    <span className="text-slate-500">Present</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-rose-500"></span>
                    <span className="text-slate-500">Absent</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-amber-400"></span>
                    <span className="text-slate-500">Excused</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-slate-100 border border-slate-200"></span>
                    <span className="text-slate-400">Weekend</span>
                  </div>
                </div>
              </div>

              {/* Grid Wrapper Grid Layout formatting */}
              <div className="grid grid-cols-7 gap-2 pt-2">
                {/* Rigid Day Pillars Header Labels */}
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dayLabel) => (
                  <div key={dayLabel} className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 py-1">
                    {dayLabel}
                  </div>
                ))}

                {/* May 2026 starts on a Friday, so we insert 4 blank alignment blocks to displace the week properly */}
                {[...Array(4)].map((_, index) => (
                  <div key={`blank-${index}`} className="h-12 bg-transparent"></div>
                ))}

                {/* Calendar element map array loop */}
                {mayCalendar.map((dateItem) => {
                  let statusStyle = "";
                  
                  if (dateItem.status === 0) {
                    // Styled weekend design block to look visually disabled
                    statusStyle = "bg-slate-50/60 text-slate-300 border-slate-100/70 line-through select-none";
                  } else if (dateItem.status === 1) {
                    statusStyle = "bg-emerald-50 text-emerald-800 border-emerald-100 font-bold hover:bg-emerald-100/70";
                  } else if (dateItem.status === 2) {
                    statusStyle = "bg-rose-50 text-rose-700 border-rose-200 font-bold shadow-inner";
                  } else if (dateItem.status === 3) {
                    statusStyle = "bg-amber-50 text-amber-700 border-amber-200 font-bold";
                  }

                  return (
                    <div 
                      key={dateItem.day} 
                      className={`h-12 border rounded-xl flex items-center justify-center text-sm transition cursor-default ${statusStyle}`}
                    >
                      {dateItem.day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Attendance Anomalies Summary Registry */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div>
                <h3 className="font-bold text-slate-900">Incident Registry</h3>
                <p className="text-[11px] text-slate-400 font-medium">Historical verification logs</p>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[360px] pr-1">
                {attendanceLog.map((logItem, index) => (
                  <div 
                    key={index} 
                    className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition ${
                      logItem.flag === 'unexcused' 
                        ? 'bg-rose-50/40 border-rose-100 text-slate-700' 
                        : 'bg-amber-50/40 border-amber-100 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-slate-900">{logItem.date}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        logItem.flag === 'unexcused' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {logItem.status}
                      </span>
                    </div>
                    <div className="text-slate-500 font-medium">
                      Session duration: <span className="text-slate-700 font-bold">{logItem.session}</span>
                    </div>
                    <p className="italic text-slate-500 border-t border-slate-100/50 pt-1.5">
                      Reason: "{logItem.reason}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}