import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldCheck, Check, X } from 'lucide-react';

export default function AdminDashboard() {
  const [pendingOrgs, setPendingOrgs] = useState([]);
  const token = localStorage.getItem('token');

  const fetchPendingOrgs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/pending-orgs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPendingOrgs(res.data);
    } catch (err) {
      console.error('Failed to fetch orgs');
    }
  };

  useEffect(() => { fetchPendingOrgs(); }, []);

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/approve-org/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Organization Approved!');
      fetchPendingOrgs();
    } catch (err) {
      alert('Approval failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck className="h-8 w-8 text-indigo-600" />
        <h1 className="text-3xl font-bold text-gray-900">Admin Control Panel</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Pending Approvals</h2>
        
        {pendingOrgs.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No organizations currently waiting for verification.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {pendingOrgs.map((org) => (
              <div key={org.organization_id} className="flex justify-between items-center py-4">
                <div>
                  <h3 className="font-bold text-gray-900">{org.organization_name}</h3>
                  <p className="text-sm text-gray-500">{org.email}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApprove(org.organization_id)}
                    className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg flex items-center gap-1 text-xs font-semibold cursor-pointer transition"
                  >
                    <Check className="h-4 w-4" /> Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}