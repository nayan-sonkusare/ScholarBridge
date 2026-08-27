import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Heart, ExternalLink, RefreshCw } from 'lucide-react';

const INDIAN_STATES = [
  'Chhattisgarh', 'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 
  'Maharashtra', 'Madhya Pradesh', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal'
];

const DEGREES = ['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'M.Tech', 'M.Sc', 'MBA', 'Diploma', '12th Standard'];

export default function StudentDashboard() {
  const initialCriteria = {
    state: 'Chhattisgarh', degree: 'B.Tech', course: 'Computer Science',
    min_cgpa: '8.0', annual_family_income: '250000', category: 'General', gender: 'Male'
  };

  const [criteria, setCriteria] = useState(initialCriteria);
  const [results, setResults] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) fetchFavorites();
  }, [token]);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students/favorites', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(res.data);
    } catch (err) {
      console.error('Failed to fetch favorites');
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/students/search', criteria);
      setResults(res.data);
    } catch (err) {
      alert('Search failed. Check backend endpoint.');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (scholarship) => {
    if (!token) return alert('Please login to save favorite scholarships!');

    const isFav = favorites.some((fav) => fav.scholarship_id === scholarship.scholarship_id);

    try {
      if (isFav) {
        await axios.delete(`http://localhost:5000/api/students/favorites/${scholarship.scholarship_id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFavorites(favorites.filter((fav) => fav.scholarship_id !== scholarship.scholarship_id));
      } else {
        await axios.post('http://localhost:5000/api/students/favorites', 
          { scholarship_id: scholarship.scholarship_id }, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFavorites([...favorites, scholarship]);
      }
    } catch (err) {
      if (isFav) {
        setFavorites(favorites.filter((fav) => fav.scholarship_id !== scholarship.scholarship_id));
      } else {
        setFavorites([...favorites, scholarship]);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Eligibility Panel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
          <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
            <Search className="text-indigo-600 h-5 w-5" /> Eligibility Matching
          </h2>
          <button type="button" onClick={() => setCriteria(initialCriteria)} className="text-xs text-gray-500 hover:text-indigo-600 flex items-center gap-1 cursor-pointer">
            <RefreshCw className="h-3 w-3" /> Reset
          </button>
        </div>

        <form onSubmit={handleSearch} className="space-y-3 text-sm">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Home State</label>
            <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.state} onChange={e => setCriteria({...criteria, state: e.target.value})}>
              {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Min CGPA</label>
              <input type="number" step="0.1" min="0" max="10" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.min_cgpa} onChange={e => setCriteria({...criteria, min_cgpa: e.target.value})} />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Family Income (₹)</label>
              <input type="number" step="10000" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.annual_family_income} onChange={e => setCriteria({...criteria, annual_family_income: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Degree</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.degree} onChange={e => setCriteria({...criteria, degree: e.target.value})}>
                {DEGREES.map((deg) => <option key={deg} value={deg}>{deg}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Course / Field</label>
              <input type="text" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.course} onChange={e => setCriteria({...criteria, course: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Category</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.category} onChange={e => setCriteria({...criteria, category: e.target.value})}>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Gender</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" value={criteria.gender} onChange={e => setCriteria({...criteria, gender: e.target.value})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Any">Any / All</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 cursor-pointer transition mt-4 shadow-sm">
            {loading ? 'Searching...' : 'Find Scholarships'}
          </button>
        </form>
      </div>

      {/* Main Results Feed */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 pb-2 border-b border-gray-100">
          Matching Opportunities ({results.length})
        </h2>

        {results.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border border-gray-100 text-center text-gray-500 font-medium">
            Fill out your eligibility criteria on the left and click "Find Scholarships" to start matching.
          </div>
        ) : (
          results.map((s) => {
            const isFav = favorites.some((fav) => fav.scholarship_id === s.scholarship_id);
            return (
              <div key={s.scholarship_id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:border-gray-200 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`px-2 py-0.5 text-xs font-bold rounded ${s.match_percentage === 100 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {s.match_percentage || 100}% Profile Match
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{s.scholarship_name}</h3>
                    <p className="text-gray-600 text-sm mt-1">{s.description}</p>
                  </div>
                  <button onClick={() => toggleFavorite(s)} className="p-1.5 rounded-full hover:bg-gray-50 cursor-pointer transition hover:scale-110">
                    <Heart className={`h-5 w-5 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-4">
                  <span className="text-sm font-bold text-indigo-600">
                    Reward: ₹{typeof s.amount === 'number' ? s.amount.toLocaleString('en-IN') : (s.amount || 'Covered')}
                  </span>
                  <a href={s.apply_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-gray-900 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-800 transition">
                    Apply Now <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}