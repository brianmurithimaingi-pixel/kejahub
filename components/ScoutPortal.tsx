
import React, { useState } from 'react';
import { MapPin, CheckCircle, Clock, DollarSign, PlusCircle } from 'lucide-react';
import { MOCK_TASKS } from '../constants';
import { ScoutTask } from '../types';

const ScoutPortal: React.FC = () => {
  const [tasks, setTasks] = useState<ScoutTask[]>(MOCK_TASKS);

  const handleUpdateStatus = (id: string, newStatus: ScoutTask['status']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Scout Task Management</h1>
          <p className="text-slate-500">Assign site visits and manage commission payouts.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all flex items-center">
          <PlusCircle size={18} className="mr-2" />
          Create New Task
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{task.propertyName}</h3>
                    <p className="text-sm text-slate-500">Assigned to: <span className="text-blue-600 dark:text-blue-400 font-medium">{task.scoutName}</span></p>
                    <div className="flex items-center mt-2 text-xs font-bold">
                      <span className={`px-2 py-0.5 rounded ${
                        task.status === 'Assigned' ? 'bg-amber-100 text-amber-700' : 
                        task.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {task.status}
                      </span>
                      <span className="mx-2 text-slate-300">•</span>
                      <span className="text-emerald-600 flex items-center">
                        <DollarSign size={14} className="mr-0.5" />
                        Ksh {task.commission.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {task.status === 'Assigned' && (
                    <button 
                      onClick={() => handleUpdateStatus(task.id, 'Completed')}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      Confirm Completion
                    </button>
                  )}
                  {task.status === 'Completed' && (
                    <button 
                      onClick={() => handleUpdateStatus(task.id, 'Paid')}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      Mark as Paid
                    </button>
                  )}
                  {task.status === 'Paid' && (
                    <span className="text-emerald-500 flex items-center text-sm font-bold">
                      <CheckCircle size={18} className="mr-1" />
                      Paid Out
                    </span>
                  )}
                  <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <DollarSign size={100} />
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">Total Payouts Pending</p>
            <p className="text-3xl font-bold mb-6">Ksh 12,500</p>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-2xl transition-all shadow-lg shadow-blue-600/30">
              Bulk Pay Now
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Top Scouts</h3>
            <div className="space-y-4">
              {[
                { name: 'Kevin M.', tasks: 45, rating: 4.8 },
                { name: 'Brian O.', tasks: 32, rating: 4.9 },
                { name: 'Grace W.', tasks: 28, rating: 4.7 }
              ].map(scout => (
                <div key={scout.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                      {scout.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{scout.name}</p>
                      <p className="text-xs text-slate-500">{scout.tasks} visits completed</p>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-amber-500 flex items-center">
                    ★ {scout.rating}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoutPortal;
