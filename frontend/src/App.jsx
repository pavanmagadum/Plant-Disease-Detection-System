import React, { useState } from 'react';
import axios from 'axios';
import { Leaf, Info, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUpload from './components/ImageUpload';
import Results from './components/Results';

const App = () => {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    const formData = new FormData();
    formData.append('image', file);

    try {
      // Connecting to the backend at port 8000
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await axios.post(`${API_URL}/predict`, formData);

      if (response.data.status === 'success') {
        setPrediction(response.data.data);
      } else {
        const errorDetail = response.data.detail || response.data.error || "Unknown response error.";
        setError(typeof errorDetail === 'object' ? JSON.stringify(errorDetail) : errorDetail);
      }
    } catch (err) {
      const serverError = err.response?.data?.detail || err.message;
      setError(typeof serverError === 'object' ? JSON.stringify(serverError) : serverError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Navbar UI */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <Leaf size={28} />
            </div>
            <div>
               <h1 className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                 Plant<span className="text-indigo-600">Doc</span> AI
               </h1>
               <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Experimental Diagnostics</p>
            </div>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Professional Plant Pathologist AI
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-12">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Advanced Leaf Health Analysis</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Upload a high-resolution photo of a plant leaf to detect specific diseases and receive a structured treatment plan across organic, chemical, and preventive strategies.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-6">
             <ImageUpload onUpload={handleUpload} loading={loading} />
             
             {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-red-50 border-2 border-red-100 rounded-3xl flex gap-4 text-red-700 shadow-sm"
              >
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                   <Info size={24} className="text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-red-800">Diagnostic Error</h4>
                  <p className="text-sm font-medium">{error}</p>
                </div>
              </motion.div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white p-12 rounded-3xl border-2 border-dashed border-indigo-100 flex flex-col items-center justify-center min-h-[400px] text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-slate-100 border-t-indigo-500 rounded-full animate-spin"></div>
                  <Leaf className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Analyzing Leaf Architecture...</h3>
                <p className="text-slate-500">Cross-referencing with EfficientNetB0 database</p>
              </motion.div>
            ) : prediction ? (
              <Results key="results" data={prediction} />
            ) : (
                <motion.div 
                   key="placeholder"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="h-full border-2 border-dashed border-slate-200 bg-white/50 rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                >
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <Leaf size={36} className="text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Diagnostic Result Awaiting</h3>
                  <p className="text-slate-400 max-w-xs mx-auto">Upload an image on the left to start the deep-learning diagnostic process.</p>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Feature Grid */}
      <section className="max-w-5xl mx-auto px-4 mt-24">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-12 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex flex-col gap-3">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 font-bold">1</div>
               <h4 className="font-bold text-slate-800">Advanced AI</h4>
               <p className="text-xs text-slate-500">Leverages EfficientNetB0 for superior accuracy compared to standard CNNs.</p>
            </div>
            <div className="flex flex-col gap-3">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 font-bold">2</div>
               <h4 className="font-bold text-slate-800">OOD Detection</h4>
               <p className="text-xs text-slate-500">Smart logic automatically rejects non-leaf images to prevent false reports.</p>
            </div>
            <div className="flex flex-col gap-3">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 font-bold">3</div>
               <h4 className="font-bold text-slate-800">3-Part Guidance</h4>
               <p className="text-xs text-slate-500">Structured treatment plans divided into organic, chemical, and preventive strategies.</p>
            </div>
         </div>
      </section>
    </div>
  );
};

export default App;
