"use client";

import { useState, useRef } from "react";
import { UploadCloud, X } from "lucide-react";

export default function ImageUploadClient() {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFileName(file.name);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setFileName(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">Product Image</label>
      
      <div className={preview ? "hidden" : "relative border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group overflow-hidden"}>
        <input 
          ref={inputRef}
          type="file" 
          name="image" 
          accept="image/*" 
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
        />
        <div className="w-16 h-16 bg-[#0052FF]/10 text-[#0052FF] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <UploadCloud size={28} />
        </div>
        <p className="text-sm font-medium text-slate-700 relative z-0">Click to upload or drag and drop</p>
        <p className="text-xs text-slate-500 mt-1 relative z-0">PNG, JPG or WEBP (max. 5MB)</p>
      </div>

      {preview && (
        <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-100 bg-slate-50 flex-shrink-0">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-800 line-clamp-1 max-w-[200px] md:max-w-xs">{fileName}</span>
              <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Ready to upload
              </span>
            </div>
          </div>
          <button 
            type="button" 
            onClick={handleRemove}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Remove image"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
