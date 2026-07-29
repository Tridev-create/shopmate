import { prisma } from "@/lib/prisma";
import { 
  PackageSearch, 
  Wallet, 
  CircleDollarSign, 
  ArrowRightCircle, 
  BadgeCheck, 
  Clock, 
  Store
} from "lucide-react";

export default async function ConsignorDashboard() {
  const consignments = await prisma.product.findMany({
    include: { store: true },
    orderBy: { id: "desc" },
    take: 10,
  });

  const totalEarned = consignments
    .filter((p) => p.status === "SETTLED")
    .reduce((acc, p) => acc + p.consignorAmount, 0);

  const pendingPayout = consignments
    .filter((p) => p.status === "SOLD")
    .reduce((acc, p) => acc + p.consignorAmount, 0);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-screen ">
      
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Consignment Overview
          </h1>
          <p className="text-slate-500 mt-2 flex items-center gap-2">
            Welcome back! Here is the performance of all your consigned products.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Card 1: Total Items */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-50 rounded-full blur-xl group-hover:bg-blue-100 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <PackageSearch size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-500">Total Consigned Items</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-slate-800 relative z-10">
            {consignments.length} <span className="text-lg font-medium text-slate-400">items</span>
          </p>
        </div>

        {/* Card 2: Pending Payout */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-sm border border-amber-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-200/50 rounded-full blur-xl group-hover:bg-amber-300/40 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl shadow-sm">
              <Clock size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-amber-700">Pending Payout (Sold)</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-amber-600 relative z-10">
            <span className="text-2xl mr-1">฿</span>
            {pendingPayout.toLocaleString()}
          </p>
        </div>

        {/* Card 3: Settled Payout */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-sm border border-emerald-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-200/50 rounded-full blur-xl group-hover:bg-emerald-300/40 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl shadow-sm">
              <Wallet size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-emerald-700">Settled Payout</h2>
            </div>
          </div>
          <p className="text-4xl font-extrabold text-emerald-600 relative z-10">
            <span className="text-2xl mr-1">฿</span>
            {totalEarned.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Table Header */}
        <div className="px-6 py-5 border-b border-slate-100 bg-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CircleDollarSign className="text-indigo-500" size={20} />
            <h3 className="font-semibold text-slate-800 text-lg">Product Status & Revenue Share</h3>
          </div>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
            View All <ArrowRightCircle size={16} />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="px-6 py-4 font-medium">Product Name</th>
                <th className="px-6 py-4 font-medium">Store</th>
                <th className="px-6 py-4 font-medium text-right">Selling Price</th>
                <th className="px-6 py-4 font-medium text-right">Commission</th>
                <th className="px-6 py-4 font-medium text-right">Your Share</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consignments.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">{item.name}</div>
                    <div className="text-xs text-slate-400 mt-1 line-clamp-1">{item.description || "No description"}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Store size={14} className="text-slate-400" />
                      {item.store.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-slate-700">
                    ฿{item.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block px-2.5 py-1 bg-red-50 text-red-600 rounded-md text-xs font-semibold">
                      {item.commissionType === "PERCENTAGE" ? `${item.commissionRate}%` : `฿${item.commissionRate}`}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-600">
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
                </tr>
              ))}
              
              {consignments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    No consigned items at the moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
