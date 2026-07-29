import { prisma } from "@/lib/prisma";
import { markProductAsSettled } from "@/actions/store.actions";
import Link from "next/link";
import { 
  PackageSearch, 
  Wallet, 
  CircleDollarSign, 
  BadgeCheck, 
  Clock, 
  Plus,
  Users,
  Eye
} from "lucide-react";
import ProductRowClient from "./ProductRowClient";
import ShareStoreButton from "./ShareStoreButton";

export default async function StoreDashboard() {
  const store = await prisma.store.findFirst({
    include: {
      products: {
        include: { consignor: true },
        orderBy: { id: "desc" },
      },
    },
  });

  if (!store) return <div className="p-8 text-center text-slate-500">Store data not found</div>;

  const soldProducts = store.products.filter((p) => p.status === "SOLD" || p.status === "SETTLED");
  const totalRevenue = soldProducts.reduce((acc, p) => acc + p.price, 0);
  const totalStoreProfit = soldProducts.reduce((acc, p) => acc + p.storeProfit, 0);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-screen">
      
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Store Dashboard: {store.name}
          </h1>
          <p className="text-slate-500 mt-2 flex items-center gap-2">
            Manage your consigned items, sales, and revenue shares here.
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <ShareStoreButton storeSlug={store.slug} />
          <Link 
            href="/dashboard/store/add" 
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm shadow-indigo-200"
          >
            <Plus size={18} strokeWidth={2.5} />
            Upload Product
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Card 1: Total Revenue */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-50 rounded-full blur-xl group-hover:bg-blue-100 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <CircleDollarSign size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-500">Total Sales Revenue</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-slate-800 relative z-10">
            <span className="text-2xl mr-1">฿</span>
            {totalRevenue.toLocaleString()}
          </p>
        </div>

        {/* Card 2: Store Profit */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-sm border border-emerald-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-200/50 rounded-full blur-xl group-hover:bg-emerald-300/40 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl shadow-sm">
              <Wallet size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-emerald-700">Net Profit (Store Share)</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-emerald-600 relative z-10">
            <span className="text-2xl mr-1">฿</span>
            {totalStoreProfit.toLocaleString()}
          </p>
        </div>

        {/* Card 3: Pending Payout to Consignors */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-sm border border-amber-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-200/50 rounded-full blur-xl group-hover:bg-amber-300/40 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl shadow-sm">
              <Users size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-amber-700">Sold Items (Pending Payout)</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-amber-600 relative z-10">
            {store.products.filter((p) => p.status === "SOLD").length} <span className="text-lg font-medium text-amber-600/80">items</span>
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Table Header */}
        <div className="px-6 py-5 border-b border-slate-100 bg-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <PackageSearch className="text-indigo-500" size={20} />
            <h3 className="font-semibold text-slate-800 text-lg">Consigned Products & Status</h3>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="px-6 py-4 font-medium">Product Name</th>
                <th className="px-6 py-4 font-medium">Consignor</th>
                <th className="px-6 py-4 font-medium text-right">Selling Price</th>
                <th className="px-6 py-4 font-medium text-right">Store Share</th>
                <th className="px-6 py-4 font-medium text-right">Payout Amount</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {store.products.map((item) => (
                <ProductRowClient 
                  key={item.id} 
                  item={item} 
                  actionButton={
                    item.status === "SOLD" ? (
                      <form action={markProductAsSettled.bind(null, item.id)}>
                        <button type="submit" className="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-800 transition-colors shadow-sm">
                          Confirm Payout
                        </button>
                      </form>
                    ) : null
                  }
                />
              ))}
              
              {store.products.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No consigned items at the moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Preview Button */}
      <Link
        href="/dashboard/store/preview"
        className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-6 py-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-full shadow-2xl hover:shadow-indigo-500/20 transition-all transform hover:-translate-y-1"
      >
        <Eye size={20} />
        Preview Storefront
      </Link>
    </div>
  );
}
