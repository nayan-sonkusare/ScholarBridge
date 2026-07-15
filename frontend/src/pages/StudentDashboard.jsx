import React, { useState } from 'react';
import axios from 'axios';
import { Search, Heart, ExternalLink, Award } from 'lucide-react';

export default function StudentDashboard() {
  const [criteria, setCriteria] = useState({
    state: 'Chhattisgarh', degree: 'B.Tech', course: 'Computer Science',
    min_cgpa: '8.0', annual_family_income: '250000', category: 'General', gender: 'Male'
  });
  const [results, setResults] = useState([]);
  const token = localStorage.getItem('token');

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/students/search', criteria);
      setResults(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  const saveFavorite = async (id) => {
    if (!token) return alert('Please login to save favorite scholarships!');
    try {
      await axios.post('http://localhost:5000/api/students/favorites', { scholarship_id: id }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Saved to favorites!');
    } catch (err) {
      alert('Could not save favorite');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Dynamic Criteria Form Panel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Search className="text-indigo-600" /> Eligibility Matching</h2>
        <form onSubmit={handleSearch} className="space-y-3 text-sm">
          <div>
            <label className="block text-gray-700 font-medium">Home State</label>
            <input type="text" className="w-full p-2 border rounded" value={criteria.state} onChange={e => setCriteria({...criteria, state: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-gray-700 font-medium">Current CGPA</label>
              <input type="number" step="0.1" className="w-full p-2 border rounded" value={criteria.min_cgpa} onChange={e => setCriteria({...criteria, min_cgpa: e.target.value})} />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Family Income (₹)</label>
              <input type="number" className="w-full p-2 border rounded" value={criteria.annual_family_income} onChange={e => setCriteria({...criteria, annual_family_income: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-gray-700 font-medium">Degree</label>
              <input type="text" className="w-full p-2 border rounded" value={criteria.degree} onChange={e => setCriteria({...criteria, degree: e.target.value})} />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Category</label>
              <select className="w-full p-2 border rounded" value={criteria.category} onChange={e => setCriteria({...criteria, category: e.target.value})}>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded font-semibold hover:bg-indigo-700 cursor-pointer">Find Scholarships</button>
        </form>
      </div>

      {/* Dynamic Scored Match List Display */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Matching Opportunities</h2>
        {results.length === 0 ? (
          <p className="text-gray-500 bg-white p-6 rounded-xl border text-center">Fill out your profile criteria to start matching.</p>
        ) : (
          results.map((s) => (
            <div key={s.scholarship_id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-xs font-bold rounded ${s.match_percentage === 100 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {s.match_percentage}% Profile Match
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mt-1">{s.scholarship_name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{s.description}</p>
                </div>
                <button onClick={() => saveFavorite(s.scholarship_id)} className="text-gray-400 hover:text-red-500 p-1 cursor-pointer transition">
                  <Heart className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-4">
                <span className="text-sm font-bold text-indigo-600">Reward: ₹{s.amount || 'Covered'}</span>
                {/* External Redirect Requirement fulfilled here */}
                <a href={s.apply_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-gray-900 text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-gray-800 transition">
                  Apply Now <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}