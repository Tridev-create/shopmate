import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import GlobalCartIcon from "@/components/GlobalCartIcon";
import { ShoppingBag, CreditCard, Package } from "lucide-react";
import Link from "next/link";
import { Role } from "@prisma/client";

export default async function CustomerDashboard() {
  const session = await auth();
  const userRole = session?.user?.role;
  const userId = session?.user?.id;

  if (userRole !== "CUSTOMER") {
    if (userRole === "STORE") redirect("/dashboard/store");
    if (userRole === "CONSIGNOR") redirect("/dashboard/consignor");
    redirect("/login");
  }

  // Fetch customer's orders
  const orders = await prisma.order.findMany({
    where: { customerId: userId },
    include: {
      store: true,
      products: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const totalSpent = orders.reduce((acc, order) => acc + order.totalAmount, 0);
  const totalItems = orders.reduce((acc, order) => acc + order.products.length, 0);

  return (
    <div className="max-w-7xl mx-auto p- md:p-12 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
            Hi, {session?.user?.name} 👋
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Customer Profile - Track your purchases and view your cart
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <GlobalCartIcon />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Card 1: Total Spent */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 shadow-sm border border-indigo-100 flex items-center gap-5">
          <div className="w-40 h-20 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-inner">
            <CreditCard size={28} />
          </div>
          <div>
            <p className="text-indigo-900/60 text-sm font-medium mb-1">Total Spent</p>
            <p className="text-3xl font-bold text-indigo-900">฿{totalSpent.toLocaleString()}</p>
          </div>
        </div>

        {/* Card 2: Items Purchased */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-sm border border-emerald-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-inner">
            <ShoppingBag size={28} />
          </div>
          <div>
            <p className="text-emerald-900/60 text-sm font-medium mb-1">Items Purchased</p>
            <p className="text-3xl font-bold text-emerald-900">{totalItems} Items</p>
          </div>
        </div>
      </div>

      {/* Purchase History */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-2">
          <Package className="text-slate-400" size={20} />
          <h3 className="font-semibold text-slate-800 text-lg">Purchase History</h3>
        </div>

        <div className="p-6">
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={32} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-medium text-slate-800 mb-1">No purchases yet</h3>
              <p className="text-slate-500 text-sm">Looks like you haven't bought anything. Start exploring stores!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border border-slate-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-50">
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Order ID: {order.id}</p>
                      <div className="flex items-center gap-2">
                        <Link href={`/store/${order.store.slug}`} className="font-semibold text-indigo-600 hover:underline">
                          {order.store.name}
                        </Link>
                        <span className="text-slate-300">•</span>
                        <span className="text-sm text-slate-500">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Total</p>
                      <p className="text-lg font-bold text-slate-800">฿{order.totalAmount.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {order.products.map((product) => (
                      <div key={product.id} className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center overflow-hidden border border-slate-100 flex-shrink-0">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-[10px] text-slate-400">No Img</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-800 truncate">{product.name}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{product.description}</p>
                        </div>
                        <div className="font-medium text-slate-700">
                          ฿{product.price.toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
