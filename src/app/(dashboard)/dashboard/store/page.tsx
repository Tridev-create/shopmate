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
      owner: true,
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
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
            Hi, Welcome back <span className="text-xl">👋</span>
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            {store.owner?.name ? `ร้านค้าของ ${store.owner.name}` : store.name} Dashboard - Manage your consigned items and revenue
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <ShareStoreButton storeSlug={store.slug} />
          <Link
            href="/dashboard/store/add"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0052FF] hover:bg-[#0040cc] text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
          >
            <Plus size={18} strokeWidth={2.5} />
            Upload Product
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {/* Card 1: Total Revenue (Blue) */}
        <div className="bg-gradient-to-br from-[#E8F0FF] to-[#F5F8FF] rounded-2xl p-5 shadow-sm border border-blue-50 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-blue-300 shadow-inner flex items-center justify-center text-white">
              <CircleDollarSign size={20} />
            </div>
            <div className="text-xs font-semibold text-blue-600 bg-white/60 px-2 py-1 rounded-md flex items-center gap-1">
              <span className="text-[10px]">↗</span> +12.5%
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-800">฿{totalRevenue.toLocaleString()}</p>
            </div>
            {/* Sparkline Mock */}
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 25L10 15L20 20L30 5L40 10L50 0L60 15" stroke="#0052FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Card 2: Store Profit (Purple) */}
        <div className="bg-gradient-to-br from-[#F5EEFF] to-[#FAF5FF] rounded-2xl p-5 shadow-sm border border-purple-50 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-purple-400 shadow-inner flex items-center justify-center text-white">
              <Wallet size={20} />
            </div>
            <div className="text-xs font-semibold text-purple-600 bg-white/60 px-2 py-1 rounded-md flex items-center gap-1">
              <span className="text-[10px]">↗</span> +8.2%
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Net Profit</p>
              <p className="text-2xl font-bold text-slate-800">฿{totalStoreProfit.toLocaleString()}</p>
            </div>
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 15L15 25L30 5L45 20L60 0" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Card 3: Sold Items (Yellow) */}
        <div className="bg-gradient-to-br from-[#FFF8E6] to-[#FFFCF5] rounded-2xl p-5 shadow-sm border border-amber-50 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-300 shadow-inner flex items-center justify-center text-white">
              <Users size={20} />
            </div>
            <div className="text-xs font-semibold text-amber-600 bg-white/60 px-2 py-1 rounded-md flex items-center gap-1">
              <span className="text-[10px]">↗</span> +3.1%
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Sold Items</p>
              <p className="text-2xl font-bold text-slate-800">{store.products.filter((p) => p.status === "SOLD" || p.status === "SETTLED").length}</p>
            </div>
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 10L10 20L25 15L40 25L60 5" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Card 4: Total Products (Red/Pink) */}
        <div className="bg-gradient-to-br from-[#FFEBE6] to-[#FFF5F2] rounded-2xl p-5 shadow-sm border border-rose-50 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-rose-400 shadow-inner flex items-center justify-center text-white">
              <PackageSearch size={20} />
            </div>
            <div className="text-xs font-semibold text-rose-600 bg-white/60 px-2 py-1 rounded-md flex items-center gap-1">
              <span className="text-[10px]">↗</span> +5.4%
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Products</p>
              <p className="text-2xl font-bold text-slate-800">{store.products.length}</p>
            </div>
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 20L15 5L30 15L45 0L60 10" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Charts Section (Mock UI) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Pie Chart Mock */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col">
          <h3 className="font-semibold text-slate-800 mb-6">Sales by Category</h3>
          <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
            {/* SVG Pie Chart Mock */}
            <svg width="180" height="180" viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#0052FF" strokeWidth="20" strokeDasharray="100 151" strokeDashoffset="0"></circle>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#F59E0B" strokeWidth="20" strokeDasharray="60 191" strokeDashoffset="-100"></circle>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#9333EA" strokeWidth="20" strokeDasharray="40 211" strokeDashoffset="-160"></circle>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#E11D48" strokeWidth="20" strokeDasharray="25 226" strokeDashoffset="-200"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-slate-700">100%</span>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-6 text-xs text-slate-500">
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#0052FF]"></div>Clothing</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>Accessories</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#9333EA]"></div>Shoes</div>
          </div>
        </div>

        {/* Bar Chart Mock */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">Revenue Overview</h3>
              <p className="text-xs text-slate-500 mt-1">(+43%) than last year</p>
            </div>
            <div className="flex gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#0052FF]"></div>Store Share</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#93C5FD]"></div>Consignor Payout</div>
            </div>
          </div>

          <div className="flex-1 flex items-end gap-2 md:gap-4 lg:gap-6 mt-4 relative h-[200px] border-b border-slate-100 pb-2">
            {/* Y-Axis labels */}
            <div className="absolute left-0 top-0 bottom-2 flex flex-col justify-between text-[10px] text-slate-400 pointer-events-none">
              <span>100k</span>
              <span>80k</span>
              <span>60k</span>
              <span>40k</span>
              <span>20k</span>
              <span>0</span>
            </div>

            {/* Bars */}
            <div className="w-full flex justify-between items-end pl-8">
              {[
                { h1: "40%", h2: "50%", label: "Jan" },
                { h1: "30%", h2: "65%", label: "Feb" },
                { h1: "20%", h2: "45%", label: "Mar" },
                { h1: "35%", h2: "65%", label: "Apr" },
                { h1: "65%", h2: "35%", label: "May" },
                { h1: "65%", h2: "35%", label: "Jun" },
                { h1: "35%", h2: "20%", label: "Jul" },
                { h1: "20%", h2: "65%", label: "Aug" },
                { h1: "55%", h2: "25%", label: "Sep" }
              ].map((month, i) => (
                <div key={i} className="flex flex-col items-center gap-2 w-[8%] group cursor-pointer">
                  <div className="flex gap-1 w-full items-end justify-center h-[180px]">
                    <div className="w-[45%] bg-[#0052FF] rounded-t-sm transition-all group-hover:opacity-80" style={{ height: month.h1 }}></div>
                    <div className="w-[45%] bg-[#93C5FD] rounded-t-sm transition-all group-hover:opacity-80" style={{ height: month.h2 }}></div>
                  </div>
                  <span className="text-[10px] text-slate-500">{month.label}</span>
                </div>
              ))}
            </div>
          </div>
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
