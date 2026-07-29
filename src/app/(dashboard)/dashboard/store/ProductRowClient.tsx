"use client";

import { useState } from "react";
import { Users, Clock, BadgeCheck, ImageIcon, X } from "lucide-react";
import Image from "next/image";

export default function ProductRowClient({ item, actionButton }: { item: any, actionButton: React.ReactNode }) {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <tr 
        onClick={() => setShowImage(true)}
        className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
      >
        <td className="px-6 py-4">
          <div className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
            {item.imageUrl && <ImageIcon size={16} className="text-slate-400" />}
            {item.name}
          </div>
          <div className="text-xs text-slate-400 mt-1 line-clamp-1">{item.description || "No description"}</div>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Users size={14} className="text-slate-400" />
            {item.consignor?.name || "Unknown"}
          </div>
        </td>
        <td className="px-6 py-4 text-right font-medium text-slate-700">
          ฿{item.price.toLocaleString()}
        </td>
        <td className="px-6 py-4 text-right">
          <span className="text-emerald-600 font-bold">
            +฿{item.storeProfit.toLocaleString()}
          </span>
        </td>
        <td className="px-6 py-4 text-right font-bold text-amber-600">
          ฿{item.consignorAmount.toLocaleString()}
        </td>
        <td className="px-6 py-4 text-center">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
            item.status === "AVAILABLE" ? "bg-slate-50 text-slate-600 border-slate-200" :
            item.status === "SOLD" ? "bg-amber-50 text-amber-700 border-amber-200" :
            item.status === "SETTLED" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : 
            "bg-gray-50 text-gray-600 border-gray-200"
          }`}>
            {item.status === "AVAILABLE" && <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>}
            {item.status === "SOLD" && <Clock size={12} />}
            {item.status === "SETTLED" && <BadgeCheck size={12} />}
            
            {item.status === "SETTLED" ? "Settled" : 
             item.status === "SOLD" ? "Pending" : 
             "Available"}
          </span>
        </td>
        <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
          {actionButton}
        </td>
      </tr>

      {/* Image Modal */}
      {showImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowImage(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-slate-800">{item.name}</h3>
              <button onClick={() => setShowImage(false)} className="text-slate-400 hover:text-slate-700 p-1">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 flex justify-center bg-slate-50">
              {item.imageUrl ? (
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="max-h-96 object-contain rounded-lg shadow-sm"
                />
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon size={48} className="mb-4 opacity-50" />
                  <p>No image available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
