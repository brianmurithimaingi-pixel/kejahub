
import React, { useState } from 'react';
import { Users, UserPlus, Mail, Shield, Award } from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { User } from '../types';

const UserManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Landlord' | 'Seeker' | 'Scout'>('Landlord');

  const filteredUsers = MOCK_USERS.filter(u => u.role === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">User Management</h1>
          <p className="text-slate-500">Manage community members and platform roles.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center shadow-lg shadow-blue-600/20 transition-all">
          <UserPlus size={18} className="mr-2" />
          Add New User
        </button>
      </div>

      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-fit">
        {['Landlord', 'Seeker', 'Scout'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`
              px-6 py-2 rounded-lg text-sm font-bold transition-all
              ${activeTab === tab 
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}
            `}
          >
            {tab}s
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all group">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                  <div className="flex items-center text-xs text-slate-500 mt-0.5">
                    <Mail size={12} className="mr-1" />
                    {user.email}
                  </div>
                </div>
              </div>
              {user.role === 'Scout' && (
                <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-600 p-1 rounded-lg">
                  <Award size={16} />
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50 dark:border-slate-700 grid grid-cols-2 gap-4">
              {user.role === 'Landlord' && (
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Listings</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{user.listingCount}</p>
                </div>
              )}
              {user.role === 'Scout' && (
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Unpaid Bal.</p>
                  <p className="text-lg font-bold text-emerald-600">Ksh {user.commissionBalance?.toLocaleString()}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Status</p>
                <span className="flex items-center text-sm font-bold text-emerald-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                  Active
                </span>
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <button className="flex-1 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 py-2 rounded-lg text-xs font-bold transition-colors">
                View Profile
              </button>
              <button className="flex-1 border border-rose-200 text-rose-600 hover:bg-rose-50 py-2 rounded-lg text-xs font-bold transition-colors">
                Restrict
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
