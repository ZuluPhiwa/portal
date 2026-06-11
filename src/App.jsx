import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './Pages/Auth'; 
import Dashboard from './Pages/Dashboard';
import Profile from './Pages/Profile';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ReportCard from './Pages/ReportCard';
import AttendanceView from './Pages/AttendanceView';
import CalendarView from './Pages/CalendarView';
export default function App() {
  return (
    <Router>
      <Routes>
        {/* Authentication Gateway */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Core System Portals */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        
        <Route path="/report-card" element={<ReportCard />} />
        <Route path="/attendance" element={<AttendanceView />} />
         <Route path="/calendar" element={<CalendarView />} />
        
        {/* Root Fallback Redirect to Login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}