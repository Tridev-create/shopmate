"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";

export default function ShareStoreButton({ storeSlug }: { storeSlug: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // กำหนด URL ของหน้าร้านค้าสาธารณะ
    const url = `${window.location.origin}/store/${storeSlug}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button 
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl transition-colors shadow-sm ${
        copied 
          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-200" 
          : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      {copied ? <Check size={18} strokeWidth={2.5} /> : <Link2 size={18} strokeWidth={2.5} />}
      {copied ? "Copied!" : "Copy Store Link"}
    </button>
  );
}
