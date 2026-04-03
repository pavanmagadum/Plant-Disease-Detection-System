import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, Shovel, TestTube, ShieldCheck, Leaf, MapPin } from 'lucide-react';

const Results = ({ data }) => {
  const [activeTab, setActiveTab] = useState('organic');

  if (!data) return null;

  const tabs = [
    { id: 'organic', label: 'Organic', icon: Shovel, color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'chemical', label: 'Chemical', icon: TestTube, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'prevention', label: 'Prevention', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
    >
      {/* Header Info */}
      <div className={`px-6 py-6 border-b border-slate-100 ${(data.disease || '').toLowerCase() === 'healthy' ? 'bg-green-50/50' : 'bg-red-50/50'}`}>
        <div className="flex items-center gap-2 mb-2 font-bold text-xs uppercase tracking-widest text-slate-400">
           {(data.disease || '').toLowerCase() === 'healthy' ? (
                <CheckCircle className="text-green-600" size={16} />
           ) : (
                <AlertCircle className="text-red-600" size={16} />
           )}
           {(data.disease || '').toLowerCase() === 'healthy' ? 'Health Status: Optimal' : 'Action Required'}
        </div>
        <h2 className="text-3xl font-extrabold text-slate-800 leading-tight">
           {data.disease || 'Unknown Disease'}
        </h2>
      </div>

      <div className="p-6">
        {/* Confidence Meter */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-slate-500 uppercase tracking-tight">AI Confidence</span>
            <span className="text-lg font-bold text-slate-800">{data.confidence}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${data.confidence}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full rounded-full ${data.confidence > 75 ? 'bg-indigo-500' : 'bg-amber-500'}`}
            />
          </div>
        </div>

        {/* Location Section */}
        <div className="mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
           <MapPin size={20} className="text-indigo-500 shrink-0 mt-0.5" />
           <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Upload Location Analysis</h4>
              {data.location?.extracted ? (
                <p className="text-sm font-bold text-slate-800">
                  Detected: {data.location.extracted.lat}, {data.location.extracted.lon}
                </p>
              ) : (
                <p className="text-sm font-medium text-slate-600 italic">No GPS metadata found in image.</p>
              )}
              <p className="text-[11px] text-slate-500 mt-1">
                Typical regions: <span className="font-bold">{data.location?.common_regions || "Global"}</span>
              </p>
           </div>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 py-3 px-2 rounded-xl flex flex-col items-center gap-1.5 transition-all text-xs font-bold
                ${activeTab === tab.id 
                  ? `${tab.bg} ${tab.color} border border-indigo-100 shadow-sm shadow-indigo-100` 
                  : 'bg-slate-50 text-slate-400 border border-transparent'}
              `}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Rendering */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-5 bg-slate-50 rounded-2xl border border-slate-100"
          >
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  {React.createElement(tabs.find(t => t.id === activeTab).icon, { 
                    size: 20, 
                    className: tabs.find(t => t.id === activeTab).color 
                  })}
               </div>
               <div>
                  <h4 className="font-bold text-slate-800 mb-1 capitalize">{activeTab} Guidance</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {(data.treatments && data.treatments[activeTab]) || "No specific guidance available for this category."}
                  </p>
               </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-center">
         <p className="text-[10px] text-slate-400 font-medium">Verify with a local agricultural extension agent if symptoms persist.</p>
      </div>
    </motion.div>
  );
};

export default Results;
