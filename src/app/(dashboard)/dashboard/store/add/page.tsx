import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createProduct } from "@/actions/store.actions";
import { 
  ArrowLeft, 
  UploadCloud, 
  Package, 
  Tag, 
  Users, 
  Percent, 
  Banknote 
} from "lucide-react";

export default async function StoreAddProduct() {
  // ดึงรายชื่อผู้ฝากขายที่มีอยู่ในระบบ (Role = CONSIGNOR) มาเพื่อโชว์ใน Dropdown
  const consignors = await prisma.user.findMany({
    where: { role: "CONSIGNOR" },
    select: { id: true, name: true }
  });

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 min-h-screen">
      
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/dashboard/store" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors mb-4"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Upload New Product
        </h1>
        <p className="text-slate-500 mt-2">
          Enter the details of the consigned product to start tracking sales and revenue shares.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 md:p-8">
          {/* Form Action */}
          <form action={createProduct} className="space-y-8">
            
            {/* Image Upload Area */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Product Image</label>
              <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group overflow-hidden">
                <input 
                  type="file" 
                  name="image" 
                  accept="image/*" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                />
                <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud size={28} />
                </div>
                <p className="text-sm font-medium text-slate-700 relative z-0">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500 mt-1 relative z-0">PNG, JPG or WEBP (max. 5MB)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <Package size={16} className="text-slate-400" /> Product Name
                </label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="e.g. Vintage Rock Band T-Shirt" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Product Category/Type */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <Tag size={16} className="text-slate-400" /> Category
                </label>
                <select name="description" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700 bg-white">
                  <option value="" disabled selected>Select category</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Consignor (Owner) */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <Users size={16} className="text-slate-400" /> Consignor (Owner)
                </label>
                <select name="consignorId" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700 bg-white">
                  <option value="" disabled selected>Select consignor</option>
                  {consignors.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                  {consignors.length === 0 && (
                    <option value="" disabled>No consignors found. Please add users first.</option>
                  )}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <Banknote size={16} className="text-slate-400" /> Selling Price (฿)
                </label>
                <input 
                  type="number"
                  name="price"
                  step="0.01"
                  required
                  placeholder="0.00" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Commission */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <Percent size={16} className="text-slate-400" /> Store Commission
                </label>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    name="commissionRate"
                    step="0.01"
                    required
                    defaultValue={30}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  <select name="commissionType" className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50 text-slate-700">
                    <option value="PERCENTAGE">%</option>
                    <option value="FIXED_AMOUNT">฿</option>
                  </select>
                </div>
                <p className="text-xs text-slate-500 mt-2">Deducted from the selling price</p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
              <Link 
                href="/dashboard/store"
                className="px-6 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </Link>
              <button 
                type="submit" 
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-sm shadow-indigo-200 transform hover:-translate-y-0.5"
              >
                Save Product
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
}
