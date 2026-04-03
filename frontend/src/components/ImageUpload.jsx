import React, { useState, useRef } from 'react';
import { Camera, Upload, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const ImageUpload = ({ onUpload, loading }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUploadClick = () => {
    if (selectedFile && !loading) {
      onUpload(selectedFile);
    }
  };

  const reset = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4"
    >
      <div 
        onClick={() => !loading && fileInputRef.current?.click()}
        className={`
          relative h-64 sm:h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all
          ${preview ? 'border-indigo-400 bg-indigo-50/30' : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-100 bg-white'}
          ${loading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {preview ? (
          <img src={preview} alt="Upload Preview" className="w-full h-full object-cover rounded-[22px]" />
        ) : (
          <div className="flex flex-col items-center text-slate-400">
            <Camera size={48} className="mb-4 text-slate-500" />
            <p className="font-semibold text-slate-700 underline text-lg decoration-indigo-200">Upload Image</p>
            <p className="text-sm">Drag and drop or click to browse</p>
          </div>
        )}
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden" 
          accept="image/*"
        />
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleUploadClick}
          disabled={!selectedFile || loading}
          className={`
            flex-1 py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg
            ${!selectedFile || loading 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 active:scale-95'}
          `}
        >
          {loading ? <RefreshCcw className="animate-spin" size={24} /> : "Diagnose Leaf"}
        </button>
        
        {preview && (
          <button
            onClick={reset}
            className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RefreshCcw size={20} />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ImageUpload;
