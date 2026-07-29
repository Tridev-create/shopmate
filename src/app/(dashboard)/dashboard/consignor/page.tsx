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
    where: {
      status: {
        in: ["SOLD", "SETTLED"]
      }
    },
    include: { store: true },
    orderBy: { id: "desc" },
    take: 50,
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
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
            Hi, Welcome back <span className="text-xl">👋</span>
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Consignment Overview - Track your performance across all stores
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        {/* Card 1: Settled Payout (Purple) */}
        <div className="bg-gradient-to-br from-[#F5EEFF] to-[#FAF5FF] rounded-2xl p-6 shadow-sm border border-purple-50 relative overflow-hidden flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-purple-400 shadow-inner flex items-center justify-center text-white">
              <Wallet size={24} />
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Settled Payout (Available to withdraw)</p>
              <p className="text-3xl font-bold text-slate-800">฿{totalEarned.toLocaleString()}</p>
            </div>
            <svg width="80" height="40" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 15L15 25L30 5L45 20L60 0" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Card 2: Pending Payout (Yellow) */}
        <div className="bg-gradient-to-br from-[#FFF8E6] to-[#FFFCF5] rounded-2xl p-6 shadow-sm border border-amber-50 relative overflow-hidden flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-amber-300 shadow-inner flex items-center justify-center text-white">
              <Clock size={24} />
            </div>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Pending Payout (Awaiting store confirmation)</p>
              <p className="text-3xl font-bold text-slate-800">฿{pendingPayout.toLocaleString()}</p>
            </div>
            <svg width="80" height="40" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M0 10L10 20L25 15L40 25L60 5" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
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
                <th className="px-6 py-4 font-medium">Sold Product</th>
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
                      item.status === "SOLD" ? "bg-amber-50 text-amber-700 border-amber-200" :
                      item.status === "SETTLED" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : 
                      "bg-gray-50 text-gray-600 border-gray-200"
                    }`}>
                      {item.status === "SOLD" && <Clock size={12} />}
                      {item.status === "SETTLED" && <BadgeCheck size={12} />}
                      
                      {item.status === "SETTLED" ? "Settled" : 
                       item.status === "SOLD" ? "Pending" : 
                       item.status}
                    </span>
                  </td>
                </tr>
              ))}
              
              {consignments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    You haven't sold any items yet.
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
