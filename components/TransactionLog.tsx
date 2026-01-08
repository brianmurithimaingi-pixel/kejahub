
import React from 'react';
import { MOCK_TRANSACTIONS } from '../constants';
import { CreditCard, Download, Search, Filter } from 'lucide-react';

const TransactionLog: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">M-Pesa Transactions</h1>
          <p className="text-slate-500">Track and manage all marketplace payments.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-white transition-colors">
            <Filter size={16} className="mr-2" />
            Filter
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Download size={16} className="mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
          <p className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">Total Success</p>
          <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-500">Ksh 1,240,500</p>
        </div>
        <div className="bg-rose-50 dark:bg-rose-900/10 p-4 rounded-xl border border-rose-100 dark:border-rose-900/30">
          <p className="text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider">Total Failed</p>
          <p className="text-2xl font-bold text-rose-700 dark:text-rose-500">Ksh 45,200</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
          <p className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Today's Transactions</p>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-500">124</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 dark:text-white">Recent Activity</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search by M-Pesa Code" className="pl-10 pr-4 py-1.5 text-xs bg-slate-50 dark:bg-slate-700 border-none rounded-lg outline-none w-48 focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/30 text-xs font-bold text-slate-500 uppercase">
                <th className="px-6 py-4">M-Pesa Code</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Amount (Ksh)</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="text-sm">
                  <td className="px-6 py-4 font-mono font-bold text-blue-600 dark:text-blue-400">{tx.code}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{tx.phone}</td>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{tx.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-xs font-medium text-slate-600 dark:text-slate-300">
                      {tx.service}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{tx.date}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center w-fit px-2 py-1 rounded-full text-xs font-bold ${
                      tx.status === 'Success' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${tx.status === 'Success' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex justify-center">
          <button className="text-blue-600 font-bold text-sm hover:underline">View All Transactions</button>
        </div>
      </div>
    </div>
  );
};

export default TransactionLog;
