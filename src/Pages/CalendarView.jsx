import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function CalendarView() {
  // Mock Data for June 2026 Activities
  const [events] = useState([
    {
      id: 1,
      title: "Annual Term 1 Parents' Meeting",
      date: "Friday, June 5, 2026",
      time: "09:00 AM - 13:00 PM",
      location: "School Assembly Hall",
      type: "Meeting",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
      description: "Compulsory academic progress review meeting for all parents and guardians of Form 1 to Form 5 students."
    },
    {
      id: 2,
      title: "National Culture Day Celebrations",
      date: "Friday, June 19, 2026",
      time: "All Day Event",
      location: "Main Sports Grounds",
      type: "Cultural",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
      description: "Celebrating our cultural heritage with traditional Sibhaca dances, traditional attire presentations, and historical storytelling."
    },
    {
      id: 3,
      title: "Mid-Year Terminal Examinations Begin",
      date: "Monday, June 29, 2026",
      time: "08:00 AM Session Start",
      location: "Designated Exam Centers",
      type: "Academic",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-100",
      description: "Official printing of Term 1 Final Papers. Please ensure all school fees clearances are finalized before this date."
    }
  ]);

  const [announcements] = useState([
    {
      id: 1,
      title: "Winter Uniform Regulations Enforcement",
      date: "Posted 2 days ago",
      author: "Office of the Deputy Principal",
      content: "All students are reminded to wear the official emerald green school jersey or blazer. Non-regulation jackets will be confiscated at the gate.",
      isUrgent: true
    },
    {
      id: 2,
      title: "After-School Science Remedial Classes",
      date: "Posted 1 week ago",
      author: "Science Department",
      content: "Free extra tutorial slots are now active every Tuesday and Thursday afternoon from 15:30 to 16:30 in Lab 2 for Form 5 Physics and Chemistry students.",
      isUrgent: false
    }
  ]);

  // Comprehensive structure for June 2026 Calendar Grid
  // Status definitions: 0 = Standard School Day, 4 = Weekend, 5 = Parents Meeting, 6 = Culture Day, 7 = Exams Start
  const [juneCalendar] = useState([
    { day: 1, status: 0 }, { day: 2, status: 0 }, { day: 3, status: 0 }, { day: 4, status: 0 }, { day: 5, status: 5 }, // 5: Parents Meeting
    { day: 6, status: 4 }, { day: 7, status: 4 }, // Weekend
    { day: 8, status: 0 }, { day: 9, status: 0 }, { day: 10, status: 0 }, { day: 11, status: 0 }, { day: 12, status: 0 },
    { day: 13, status: 4 }, { day: 14, status: 4 }, // Weekend
    { day: 15, status: 0 }, { day: 16, status: 0 }, { day: 17, status: 0 }, { day: 18, status: 0 }, { day: 19, status: 6 }, // 6: Culture Day
    { day: 20, status: 4 }, { day: 21, status: 4 }, // Weekend
    { day: 22, status: 0 }, { day: 23, status: 0 }, { day: 24, status: 0 }, { day: 25, status: 0 }, { day: 26, status: 0 },
    { day: 27, status: 4 }, { day: 28, status: 4 }, // Weekend
    { day: 29, status: 7 }, { day: 30, status: 0 } // 7: Exams Start
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex  text-slate-800">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900">School Events Calendar</h1>
            <p className="text-xs text-slate-500 font-medium">Official event schedule and management updates</p>
          </div>
        </header>

        {/* Core Layout Workspace */}
        <div className="p-6 md:p-8 grid lg:grid-cols-3 gap-6 max-w-7xl w-full mx-auto items-start">
          
          {/* LEFT SIDE: Visual Matrix + Activity Descriptions */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Visual Month Tracker Grid Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-50 pb-3 gap-2">
                <div>
                  <h3 className="font-bold text-slate-900">June 2026 Schedule Map</h3>
                  <p className="text-[11px] text-slate-400 font-medium font-semibold uppercase tracking-wider text-amber-500">Upcoming Month Preview</p>
                </div>
                
                {/* Descriptive Legend Map */}
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-wide">
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-blue-600"></span>
                    <span className="text-slate-500">Meeting</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-amber-500"></span>
                    <span className="text-slate-500">Cultural</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-rose-600"></span>
                    <span className="text-slate-500">Exams</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-md bg-slate-50 border border-slate-100"></span>
                    <span className="text-slate-400">Weekend</span>
                  </div>
                </div>
              </div>

              {/* Grid System Layout */}
              <div className="grid grid-cols-7 gap-2 pt-2">
                {/* Day Columns Headers */}
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dayLabel) => (
                  <div key={dayLabel} className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 py-1">
                    {dayLabel}
                  </div>
                ))}

                {/* June 1st, 2026 lands on a Monday, so NO empty padding elements are required for this month grid! */}

                {/* Grid Item Generation Loop */}
                {juneCalendar.map((dateItem) => {
                  let statusStyle = "bg-white text-slate-700 border-slate-100 hover:border-emerald-600/30 hover:bg-slate-50/50";
                  
                  if (dateItem.status === 4) {
                    statusStyle = "bg-slate-50/60 text-slate-300 border-slate-100/70 select-none line-through";
                  } else if (dateItem.status === 5) {
                    statusStyle = "bg-blue-50 text-blue-800 border-blue-200 font-black shadow-sm ring-2 ring-blue-100";
                  } else if (dateItem.status === 6) {
                    statusStyle = "bg-amber-50 text-amber-800 border-amber-300 font-black shadow-sm ring-2 ring-amber-100";
                  } else if (dateItem.status === 7) {
                    statusStyle = "bg-rose-50 text-rose-700 border-rose-200 font-black shadow-sm ring-2 ring-rose-100 animate-pulse";
                  }

                  return (
                    <div 
                      key={dateItem.day} 
                      className={`h-12 border rounded-xl flex items-center justify-center text-sm transition cursor-default relative group ${statusStyle}`}
                    >
                      <span>{dateItem.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Activities Details Cards Wrapper */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-900">Event Descriptions & Agendas</h2>
              </div>

              <div className="space-y-4">
                {events.map((event) => (
                  <div 
                    key={event.id}
                    className="p-5 rounded-2xl border border-slate-100 flex flex-col sm:flex-row gap-4 items-start"
                  >
                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex flex-col items-center justify-center border border-emerald-100 shrink-0 text-emerald-800">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-950 text-base leading-tight">{event.title}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border tracking-wide uppercase ${event.badgeColor}`}>
                          {event.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center text-xs text-slate-500 gap-x-4 gap-y-1 font-medium">
                        <span className="text-slate-900 font-semibold">{event.date}</span>
                        <span>&bull;</span>
                        <span>{event.time}</span>
                        <span>&bull;</span>
                        <span className="text-emerald-700 font-semibold">{event.location}</span>
                      </div>

                      <p className="text-xs text-slate-500 font-normal leading-relaxed pt-1">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Announcements Board Panel */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Notice Board</h2>
              <p className="text-xs text-slate-400 font-medium">Official broadcast memos</p>
            </div>

            <div className="space-y-4">
              {announcements.map((memo) => (
                <div 
                  key={memo.id}
                  className={`p-4 rounded-xl border transition ${
                    memo.isUrgent ? 'bg-rose-50/40 border-rose-100' : 'bg-slate-50/60 border-slate-100'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <h4 className="font-bold text-sm text-slate-900 leading-tight">{memo.title}</h4>
                    {memo.isUrgent && (
                      <span className="bg-rose-100 text-rose-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0">
                        Urgent
                      </span>
                    )}
                  </div>
                  
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mb-3">
                    {memo.content}
                  </p>
                  
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold border-t border-slate-100/50 pt-2">
                    <span>{memo.author}</span>
                    <span className="italic">{memo.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}