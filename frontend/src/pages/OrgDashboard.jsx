import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle, Trash2, Calendar, IndianRupee } from 'lucide-react';

export default function OrgDashboard() {
  const [scholarships, setScholarships] = useState([]);
  const [formData, setFormData] = useState({
    scholarship_name: '', description: '', amount: '', eligible_state: 'All India',
    eligible_course: '', degree: '', min_cgpa: '0.0', income_limit: '',
    category: 'All', gender: 'All', minority: 'No', disability: 'No',
    documents_required: '', deadline: '', official_website: '', apply_link: ''
  });

  const token = localStorage.getItem('token');

  const fetchMyScholarships = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/scholarships/my', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setScholarships(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchMyScholarships(); }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/scholarships', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Scholarship Published Successfully!');
      fetchMyScholarships(); // Refresh list
    } catch (err) {
      alert(err.response?.data?.message || 'Error publishing scholarship');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this scholarship?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/scholarships/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchMyScholarships();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Creation Form Column */}
      <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <PlusCircle className="text-indigo-600" /> Create Scholarship
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <div>
            <label className="block font-medium text-gray-700">Scholarship Name</label>
            <input type="text" name="scholarship_name" required onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="e.g. Reliance Merit Scholarship" />
          </div>
          <div>
            <label className="block font-medium text-gray-700">Description</label>
            <textarea name="description" required onChange={handleChange} className="w-full p-2 border rounded-md" rows="2"></textarea>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-medium text-gray-700">Amount (₹)</label>
              <input type="number" name="amount" onChange={handleChange} className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Deadline</label>
              <input type="date" name="deadline" required onChange={handleChange} className="w-full p-2 border rounded-md" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-medium text-gray-700">Min CGPA</label>
              <input type="number" step="0.1" name="min_cgpa" onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="8.5" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Max Family Income (₹)</label>
              <input type="number" name="income_limit" onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="600000" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-medium text-gray-700">Eligible State</label>
              <input type="text" name="eligible_state" value={formData.eligible_state} onChange={handleChange} className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Degree/Course</label>
              <input type="text" name="degree" onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="B.Tech" />
            </div>
          </div>
          <div>
            <label className="block font-medium text-gray-700">Official Apply Link</label>
            <input type="url" name="apply_link" required onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="https://org.com/apply" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition cursor-pointer">Publish</button>
        </form>
      </div>

      {/* Managed Listings Column */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Your Active Scholarships</h2>
        {scholarships.length === 0 ? (
          <p className="text-gray-500 bg-white p-6 rounded-xl border text-center">No scholarships posted yet.</p>
        ) : (
          scholarships.map((s) => (
            <div key={s.scholarship_id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{s.scholarship_name}</h3>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">{s.description}</p>
                <div className="flex gap-4 mt-3 text-xs font-medium text-gray-500">
                  <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded">
                    <IndianRupee className="h-3 w-3" /> {s.amount || 'Variable'}
                  </span>
                  <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded">
                    <Calendar className="h-3 w-3" /> Till: {new Date(s.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <button onClick={() => handleDelete(s.scholarship_id)} className="text-red-500 hover:text-red-700 p-2 cursor-pointer transition">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}