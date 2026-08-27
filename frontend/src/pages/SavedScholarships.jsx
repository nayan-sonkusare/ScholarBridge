import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, ExternalLink, Bookmark } from 'lucide-react';

export default function SavedScholarships() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students/favorites', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(res.data);
    } catch (err) {
      console.error('Failed to fetch favorites');
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (scholarshipId) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/favorites/${scholarshipId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(favorites.filter(fav => fav.scholarship_id !== scholarshipId));
    } catch (err) {
      setFavorites(favorites.filter(fav => fav.scholarship_id !== scholarshipId));
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
        <Bookmark className="h-7 w-7 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800">Saved Scholarships</h1>
        <span className="bg-indigo-100 text-indigo-700 font-semibold text-xs px-2.5 py-1 rounded-full">
          {favorites.length}
        </span>
      </div>

      {loading ? (
        <div className="bg-white p-8 rounded-xl border border-gray-100 text-center text-gray-500">Loading saved items...</div>
      ) : favorites.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-gray-100 text-center space-y-2">
          <Heart className="h-10 w-10 text-gray-300 mx-auto" />
          <p className="text-gray-500 font-medium">You haven't saved any scholarships yet.</p>
          <p className="text-xs text-gray-400">Click the heart icon on any listing in your Dashboard to view it here anytime.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((s) => (
            <div key={s.scholarship_id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:border-gray-200 transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{s.scholarship_name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{s.description}</p>
                </div>
                <button 
                  onClick={() => removeFavorite(s.scholarship_id)} 
                  className="p-1.5 rounded-full hover:bg-gray-50 cursor-pointer transition hover:scale-110"
                  title="Remove from Saved"
                >
                  <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-4">
                <span className="text-sm font-bold text-indigo-600">
                  Reward: ₹{typeof s.amount === 'number' ? s.amount.toLocaleString('en-IN') : (s.amount || 'Covered')}
                </span>
                <a 
                  href={s.apply_link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1 bg-gray-900 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-800 transition"
                >
                  Apply Now <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}