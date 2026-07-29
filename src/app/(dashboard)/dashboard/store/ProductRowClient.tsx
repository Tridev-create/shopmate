"use client";

import { useState } from "react";
import { Users, Clock, BadgeCheck, ImageIcon, X, Edit, Save, Trash2 } from "lucide-react";
import { updateProductDetails, deleteProduct } from "@/actions/store.actions";

export default function ProductRowClient({ item, actionButton }: { item: any, actionButton: React.ReactNode }) {
  const [showImage, setShowImage] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [editName, setEditName] = useState(item.name);
  const [editPrice, setEditPrice] = useState(item.price);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      setIsSaving(true);
      await updateProductDetails(item.id, {
        name: editName,
        price: Number(editPrice),
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update product:", error);
      alert("Error updating product");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        await deleteProduct(item.id);
      } catch (error) {
        console.error("Failed to delete product:", error);
        alert("Error deleting product");
      }
    }
  };

  return (
    <>
      <tr 
        onClick={() => !isEditing && setShowImage(true)}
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
        <td className="px-6 py-4 text-right flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => setIsEditing(true)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Edit Product"
          >
            <Edit size={16} />
          </button>
          <button 
            onClick={handleDelete}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Product"
          >
            <Trash2 size={16} />
          </button>
          {actionButton}
        </td>
      </tr>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setIsEditing(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Edit size={18} className="text-indigo-600" />
                Edit Product
              </h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-700 p-1">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                <input 
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Selling Price (฿)</label>
                <input 
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  required
                  min="0"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Note: Profit shares will be automatically recalculated based on the agreed commission rate.
                </p>
              </div>
              
              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-2 text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  {isSaving ? "Saving..." : (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImage && !isEditing && (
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
