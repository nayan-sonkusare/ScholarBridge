import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import OrgDashboard from './pages/OrgDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Register from './pages/Register';
import SavedScholarships from './pages/SavedScholarships';


export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        <Navbar />
        <main className="py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/org/dashboard" element={<OrgDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/student/saved" element={<SavedScholarships />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}