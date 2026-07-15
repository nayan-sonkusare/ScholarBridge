import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export default function Register() {
  const [role, setRole] = useState('student'); // 'student' or 'organization'
  const [formData, setFormData] = useState({
    username: '',          // Used for Student
    organization_name: '', // Used for Organization
    email: '',
    password: '',
    certificate_url: ''    // Optional placeholder for Org PDF certification
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let url = '';
      let payload = {};

      if (role === 'student') {
        url = 'http://localhost:5000/api/auth/student/register';
        payload = {
          username: formData.username,
          email: formData.email,
          password: formData.password
        };
      } else {
        url = 'http://localhost:5000/api/auth/org/register';
        payload = {
          organization_name: formData.organization_name,
          email: formData.email,
          password: formData.password,
          certificate_url: formData.certificate_url
        };
      }

      const res = await axios.post(url, payload);
      alert(res.data.message || 'Registration successful!');
      
      // Redirect to login page after successful signup
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-xl shadow-md border border-gray-100">
      <div className="flex flex-col items-center mb-6">
        <div className="bg-indigo-50 p-3 rounded-full text-indigo-600 mb-2">
          <UserPlus className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 text-center">Create an Account</h2>
        <p className="text-sm text-gray-500 mt-1">Join ScholarBridge to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selection Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">I want to register as a:</label>
          <select 
            value={role} 
            onChange={(e) => {
              setRole(e.target.value);
              // Clear inputs when swapping roles to avoid mixed data
              setFormData({ username: '', organization_name: '', email: '', password: '', certificate_url: '' });
            }} 
            className="w-full p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm"
          >
            <option value="student">Student</option>
            <option value="organization">Organization / Funding Provider</option>
          </select>
        </div>

        {/* Dynamic Name Input Fields */}
        {role === 'student' ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name / Username</label>
            <input 
              type="text" 
              name="username"
              required 
              value={formData.username} 
              onChange={handleChange} 
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm" 
              placeholder="Enter your full name" 
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Organization Name</label>
            <input 
              type="text" 
              name="organization_name"
              required 
              value={formData.organization_name} 
              onChange={handleChange} 
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm" 
              placeholder="e.g. Reliance Foundation" 
            />
          </div>
        )}

        {/* Shared Credentials Inputs */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input 
            type="email" 
            name="email"
            required 
            value={formData.email} 
            onChange={handleChange} 
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm" 
            placeholder="name@example.com" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input 
            type="password" 
            name="password"
            required 
            value={formData.password} 
            onChange={handleChange} 
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm" 
            placeholder="••••••••" 
          />
        </div>

        {/* Conditional Field for Organization Documents */}
        {role === 'organization' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate Link / URL (Optional)</label>
            <input 
              type="url" 
              name="certificate_url"
              value={formData.certificate_url} 
              onChange={handleChange} 
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm" 
              placeholder="https://cloudinary.com/your-pdf-cert" 
            />
            <p className="text-xs text-gray-400 mt-1">Provide a verification link for our administrators to approve your portal access.</p>
          </div>
        )}

        <button 
          type="submit" 
          className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-sm cursor-pointer mt-2 text-sm"
        >
          Sign Up
        </button>
      </form>

      <div className="text-center mt-4 text-xs text-gray-600">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}