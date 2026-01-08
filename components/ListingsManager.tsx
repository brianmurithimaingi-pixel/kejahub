
import React, { useState } from 'react';
import { ShieldCheck, XCircle, Eye, CheckCircle2, MapPin } from 'lucide-react';
import { MOCK_PROPERTIES } from '../constants';
import { Property, PropertyStatus } from '../types';

const ListingsManager: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const getStatusColor = (status: PropertyStatus) => {
    switch (status) {
      case PropertyStatus.VERIFIED: return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case PropertyStatus.PENDING: return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case PropertyStatus.REJECTED: return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400';
    }
  };

  const handleVerify = (id: string, approve: boolean) => {
    setProperties(prev => prev.map(p => 
      p.id === id ? { ...p, status: approve ? PropertyStatus.VERIFIED : PropertyStatus.REJECTED } : p
    ));
    setSelectedProperty(null);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Listing Management</h1>
          <p className="text-slate-500">Review and verify properties uploaded by landlords.</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
          <span className="text-blue-600 dark:text-blue-400 text-sm font-bold">12 Listings awaiting review</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Property Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Landlord</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Price (Ksh)</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {properties.map((prop) => (
              <tr key={prop.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <img src={prop.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="font-semibold text-slate-900 dark:text-white">{prop.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{prop.landlord}</td>
                <td className="px-6 py-4 font-mono font-medium text-slate-900 dark:text-white">{prop.price.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusColor(prop.status)}`}>
                    {prop.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button 
                      onClick={() => setSelectedProperty(prop)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="Review Details"
                    >
                      <Eye size={18} />
                    </button>
                    {prop.status === PropertyStatus.PENDING && (
                      <>
                        <button 
                          onClick={() => handleVerify(prop.id, true)}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                          title="Approve"
                        >
                          <CheckCircle2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleVerify(prop.id, false)}
                          className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors"
                          title="Reject"
                        >
                          <XCircle size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Verification Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Verify Property: {selectedProperty.name}</h2>
              <button onClick={() => setSelectedProperty(null)} className="text-slate-400 hover:text-slate-600">
                <XCircle size={24} />
              </button>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-700 dark:text-slate-300">Property Image</h3>
                <img src={selectedProperty.imageUrl} className="w-full h-48 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-700" />
                <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-xl space-y-2">
                  <p className="text-sm text-slate-500">Landlord: <span className="text-slate-900 dark:text-white font-medium">{selectedProperty.landlord}</span></p>
                  <p className="text-sm text-slate-500">Listed Price: <span className="text-slate-900 dark:text-white font-medium">Ksh {selectedProperty.price.toLocaleString()}</span></p>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-slate-700 dark:text-slate-300 flex items-center">
                  <MapPin size={18} className="mr-2 text-rose-500" />
                  GPS Coordinates
                </h3>
                <div className="aspect-video bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center text-slate-400 flex-col">
                  <p className="text-xs mb-1">Interactive Map Placeholder</p>
                  <p className="font-mono text-sm">{selectedProperty.location.lat}, {selectedProperty.location.lng}</p>
                </div>
                <div className="pt-6 flex space-x-3">
                  <button 
                    onClick={() => handleVerify(selectedProperty.id, true)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-emerald-600/20"
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => handleVerify(selectedProperty.id, false)}
                    className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-rose-600/20"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingsManager;
