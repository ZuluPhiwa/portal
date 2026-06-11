import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function ReportCard() {
  // Mock Data reflecting Manzini Central High standards
  const [reportData] = useState({
    term: "Term 1 (First Mid-Year Evaluation)",
    year: "2026",
    classRank: "3rd of 42",
    overallAverage: "80.5%",
    overallGrade: "A",
    conduct: "Excellent",
    subjects: [
      { 
        name: "Mathematics", 
        teacher: "Mr. Gamedze", 
        testScore: 85, 
        assignmentScore: 90, 
        examScore: 88, 
        finalScore: 88, 
        grade: "A", 
        remarks: "Outstanding logical and quantitative analysis." 
      },
      { 
        name: "English Language", 
        teacher: "Mrs. Nxumalo", 
        testScore: 72, 
        assignmentScore: 80, 
        examScore: 76, 
        finalScore: 76, 
        grade: "B", 
        remarks: "Excellent grasp of comprehension and creative prose." 
      },
      { 
        name: "SiSwati", 
        teacher: "Make Mdluli", 
        testScore: 94, 
        assignmentScore: 88, 
        examScore: 91, 
        finalScore: 91, 
        grade: "A", 
        remarks: "Ufika kahle kakhulu. Brilliant language fluency." 
      },
      { 
        name: "Physics", 
        teacher: "Mr. Shongwe", 
        testScore: 80, 
        assignmentScore: 85, 
        examScore: 87, 
        finalScore: 85, 
        grade: "A", 
        remarks: "Grasps physical equations and concepts quickly." 
      },
      { 
        name: "Chemistry", 
        teacher: "Miss Tsabedze", 
        testScore: 60, 
        assignmentScore: 70, 
        examScore: 64, 
        finalScore: 64, 
        grade: "C", 
        remarks: "Needs to commit more time to organic mechanisms." 
      },
      { 
        name: "Biology", 
        teacher: "Mr. Mamba", 
        testScore: 75, 
        assignmentScore: 82, 
        examScore: 80, 
        finalScore: 79, 
        grade: "B", 
        remarks: "Consistent effort. Good laboratory practice." 
      }
    ],
    teacherRemarks: "Sipho is a dedicated, well-behaved student. He has shown phenomenal strength in Science and Native languages. With just a little more effort applied to Chemistry formulas, he could easily contest for the top position in the form group.",
    principalRemarks: "An excellent performance overall. Sipho continues to embody our school motto that 'It is Possible'. Keep up this high standard."
  });

  return (
    <div className="min-h-screen bg-slate-50 flex  text-slate-800">
      {/* Reusable System Sidebar */}
      <Sidebar />

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Row */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Official Report Transcript</h1>
            <p className="text-xs text-slate-500 font-medium">{reportData.term} &bull; {reportData.year}</p>
          </div>
          {/* Print button asset for real-world usability */}
          <button 
            onClick={() => window.print()}
            className="flex items-center space-x-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 px-4 rounded-xl text-xs transition shadow-sm print:hidden"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print Report</span>
          </button>
        </header>

        {/* Report Card Dynamic Container */}
        <div className="p-6 md:p-8 space-y-6 max-w-7xl w-full mx-auto print:p-0">
          
          {/* Key Executive Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Overall Average</span>
              <span className="text-2xl font-black text-emerald-800">{reportData.overallAverage}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Form Position</span>
              <span className="text-2xl font-black text-slate-900">{reportData.classRank}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Final Grade Symbol</span>
              <span className="text-2xl font-black text-amber-500">{reportData.overallGrade}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">General Conduct</span>
              <span className="text-2xl font-black text-emerald-600">{reportData.conduct}</span>
            </div>
          </div>

          {/* Granular Performance Assessment Ledger Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Term Assessment Matrix</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-6 w-1/4">Subject & Instructor</th>
                    <th className="py-3 px-4 text-center">Tests (30%)</th>
                    <th className="py-3 px-4 text-center">Assignments (20%)</th>
                    <th className="py-3 px-4 text-center">Exam (50%)</th>
                    <th className="py-3 px-4 text-center">Total Weighted</th>
                    <th className="py-3 px-4 text-center">Grade</th>
                    <th className="py-3 px-6 hidden md:table-cell w-1/3">Subject Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-medium">
                  {reportData.subjects.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition align-top">
                      {/* Subject Name / Teacher */}
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="text-[11px] text-slate-400 font-normal">{item.teacher}</div>
                      </td>
                      {/* Test breakdown */}
                      <td className="py-4 px-4 text-center text-slate-600 font-normal">{item.testScore}%</td>
                      {/* Assignment breakdown */}
                      <td className="py-4 px-4 text-center text-slate-600 font-normal">{item.assignmentScore}%</td>
                      {/* Exam breakdown */}
                      <td className="py-4 px-4 text-center text-slate-600 font-normal">{item.examScore}%</td>
                      {/* Final Weighted output computation */}
                      <td className="py-4 px-4 text-center">
                        <span className="inline-block px-2 py-1 bg-slate-100 text-slate-900 font-bold rounded-lg text-xs">
                          {item.finalScore}%
                        </span>
                      </td>
                      {/* Grade Badge */}
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-block font-black px-2.5 py-0.5 rounded-md text-xs ${
                          item.grade === 'A' ? 'bg-green-50 text-green-700' :
                          item.grade === 'B' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {item.grade}
                        </span>
                      </td>
                      {/* Subject Remark Column */}
                      <td className="py-4 px-6 hidden md:table-cell text-xs text-slate-500 font-normal italic leading-relaxed">
                        "{item.remarks}"
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Official Endorsements & Remarks Block */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Class Teacher Endorsement Box */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-50 pb-2">
                  Class Teacher's Commentary
                </h4>
                <p className="text-xs text-slate-600 italic leading-relaxed mt-3">
                  "{reportData.teacherRemarks}"
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                <span className="text-xs font-bold text-slate-800">Mrs. Nxumalo</span>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Signed Electonically</span>
              </div>
            </div>

            {/* Principal Signature & Endorsement Box */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 flex flex-col justify-between border-t-4 border-t-emerald-800">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-50 pb-2">
                  Principal's Endorsement
                </h4>
                <p className="text-xs text-slate-600 italic leading-relaxed mt-3">
                  "{reportData.principalRemarks}"
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-800 block">Administration Desk</span>
                  <span className="text-[9px] font-bold text-amber-500 tracking-wider uppercase">Manzini Central High</span>
                </div>
                <div className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center font-serif font-black text-xs text-slate-300 tracking-tighter select-none  -rotate-12 bg-slate-50">
                  SEAL
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}