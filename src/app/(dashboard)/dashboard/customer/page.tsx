import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ShoppingBag, CreditCard, Package, LayoutDashboard, Heart, Settings, LogOut, UserCircle } from "lucide-react";
import Link from "next/link";
import { Role } from "@prisma/client";

type Props = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function CustomerDashboard(props: Props) {
  const searchParams = await props.searchParams;
  const tab = searchParams?.tab || "dashboard";
  
  const session = await auth();
  const userRole = session?.user?.role;
  const userId = session?.user?.id;
  const userName = session?.user?.name || "Customer";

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

  // Fetch customer's wishlist
  const wishlists = await prisma.wishlistItem.findMany({
    where: { userId },
    include: {
      product: {
        include: {
          store: true,
        }
      }
    },
    orderBy: { createdAt: "desc" },
  });

  const totalSpent = orders.reduce((acc, order) => acc + order.totalAmount, 0);
  const totalItems = orders.reduce((acc, order) => acc + order.products.length, 0);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden font-sans">
      {/* Sidebar (Desktop) */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col flex-shrink-0">
        {/* User Profile */}
        <div className="p-6 border-b border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-500 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <UserCircle size={28} />
          </div>
          <div className="overflow-hidden">
            <h2 className="text-[15px] font-bold text-slate-900 truncate">{userName}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <p className="text-[11px] font-medium text-slate-500">Active Session</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          <Link href="/dashboard/customer?tab=dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${tab === 'dashboard' ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
            <LayoutDashboard size={18} />
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link href="/dashboard/customer?tab=orders" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${tab === 'orders' ? 'bg-slate-100 text-slate-900 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
            <Package size={18} />
            <span className="text-sm">My Orders</span>
          </Link>
          <Link href="/dashboard/customer?tab=wishlist" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${tab === 'wishlist' ? 'bg-slate-100 text-slate-900 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
            <Heart size={18} />
            <span className="text-sm">Wishlist</span>
          </Link>
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-200 space-y-1.5">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all font-medium">
            <Settings size={18} />
            <span className="text-sm">Settings</span>
          </Link>
          <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium">
            <LogOut size={18} />
            <span className="text-sm">Log out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="max-w-[1400px] mx-auto p-6 md:p-10 lg:p-12">
          {/* Header */}
          <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
                {tab === 'dashboard' && 'Dashboard Overview'}
                {tab === 'orders' && 'My Orders'}
                {tab === 'wishlist' && 'My Wishlist'}
              </h1>
              <p className="text-slate-500 text-sm">
                {tab === 'dashboard' && `Welcome back, ${userName}. Here's a summary of your purchases.`}
                {tab === 'orders' && `View all your past purchases and their detailed status.`}
                {tab === 'wishlist' && `Items you've saved for later.`}
              </p>
            </div>
          </div>

          {tab === 'dashboard' && (
            <>
              {/* Quick Stats - Premium Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {/* Card 1: Total Spent */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-orange-500/20 transition-colors"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <p className="text-slate-500 text-sm font-medium">Total Spent</p>
                    <div className="w-8 h-8 rounded-full bg-slate-50 text-orange-500 flex items-center justify-center border border-slate-100">
                      <CreditCard size={14} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-slate-900 tracking-tight relative z-10">
                    <span className="text-orange-500 mr-1">฿</span>
                    {totalSpent.toLocaleString()}
                  </p>
                </div>

                {/* Card 2: Total Orders */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <p className="text-slate-500 text-sm font-medium">Total Orders</p>
                    <div className="w-8 h-8 rounded-full bg-slate-50 text-blue-500 flex items-center justify-center border border-slate-100">
                      <ShoppingBag size={14} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-slate-900 tracking-tight relative z-10">
                    {orders.length}
                  </p>
                </div>
                
                {/* Card 3: Items Purchased */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <p className="text-slate-500 text-sm font-medium">Items Purchased</p>
                    <div className="w-8 h-8 rounded-full bg-slate-50 text-emerald-500 flex items-center justify-center border border-slate-100">
                      <Package size={14} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-slate-900 tracking-tight relative z-10">
                    {totalItems}
                  </p>
                </div>
              </div>

              {/* Purchase History (Compact) */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="font-bold text-slate-900 text-xl">Recent Orders</h3>
                  <Link href="/dashboard/customer?tab=orders" className="text-sm font-medium text-slate-500 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 hover:text-slate-900 transition-colors">
                    View All Orders
                  </Link>
                </div>

                <div className="p-0">
                  {orders.length === 0 ? (
                    <div className="text-center py-20">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-200">
                        <ShoppingBag size={36} className="text-slate-400" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">No orders found</h3>
                      <p className="text-slate-500 text-sm max-w-md mx-auto">You haven't made any purchases yet. Explore our stores and find something you love!</p>
                    </div>
                  ) : (
                    <div className="w-full overflow-x-auto">
                      <table className="w-full text-left min-w-[800px]">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-widest bg-slate-50">
                            <th className="px-8 py-5">Order ID</th>
                            <th className="px-8 py-5">Store</th>
                            <th className="px-8 py-5">Date</th>
                            <th className="px-8 py-5">Status</th>
                            <th className="px-8 py-5 text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {orders.slice(0, 5).map((order) => (
                            <tr key={order.id} className="hover:bg-slate-50/80 transition-colors group">
                              <td className="px-8 py-6">
                                <span className="text-sm font-bold text-orange-600">
                                  #ORD-{order.id.substring(0, 5).toUpperCase()}
                                </span>
                              </td>
                              <td className="px-8 py-6">
                                <Link href={`/store/${order.store.slug}`} className="text-sm font-medium text-slate-900 hover:text-orange-500 transition-colors">
                                  {order.store.name}
                                </Link>
                              </td>
                              <td className="px-8 py-6">
                                <span className="text-sm text-slate-500">
                                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                                    year: "numeric", month: "short", day: "numeric"
                                  })}
                                </span>
                              </td>
                              <td className="px-8 py-6">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 border border-emerald-200 text-emerald-600">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  Completed
                                </span>
                              </td>
                              <td className="px-8 py-6 text-right">
                                <span className="text-sm font-bold text-slate-900">
                                  ฿{order.totalAmount.toLocaleString()}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {tab === 'orders' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-6">
              {orders.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-200">
                    <Package size={36} className="text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No orders history</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto">Your order list is completely empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 transition-colors shadow-sm">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-md border border-orange-100">
                              #ORD-{order.id.substring(0, 8).toUpperCase()}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 border border-emerald-200 text-emerald-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              Completed
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-500">Store:</span>
                            <Link href={`/store/${order.store.slug}`} className="font-semibold text-slate-900 hover:text-orange-500 hover:underline transition-colors text-sm">
                              {order.store.name}
                            </Link>
                            <span className="text-slate-300 px-1">•</span>
                            <span className="text-sm text-slate-500">
                              {new Date(order.createdAt).toLocaleString("en-US", {
                                year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
                              })}
                            </span>
                          </div>
                        </div>
                        <div className="text-left md:text-right">
                          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Order Total</p>
                          <p className="text-2xl font-bold text-slate-900">฿{order.totalAmount.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Items in this order</h4>
                        {order.products.map((product) => (
                          <div key={product.id} className="flex flex-col sm:flex-row sm:items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-200">
                              {product.imageUrl ? (
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-1" />
                              ) : (
                                <span className="text-[10px] text-slate-400">No Img</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-base font-bold text-slate-900 truncate">{product.name}</p>
                              <p className="text-sm text-slate-500 line-clamp-1 mt-0.5">{product.description || "No description available"}</p>
                            </div>
                            <div className="font-bold text-slate-900 text-lg bg-white px-4 py-2 rounded-lg border border-slate-200">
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
          )}

          {tab === 'wishlist' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-6">
              {wishlists.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-orange-100">
                    <Heart size={36} className="text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Wishlist is empty</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">You haven't saved any items yet. Start adding items to your wishlist to easily find them later!</p>
                  <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-medium rounded-xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors">
                    <ShoppingBag size={18} />
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlists.map((item) => (
                    <div key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors shadow-sm flex flex-col">
                      <div className="aspect-square bg-slate-50 p-6 flex items-center justify-center border-b border-slate-100 relative">
                        {item.product.imageUrl ? (
                          <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-slate-400 font-medium">No Image</span>
                        )}
                        <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 text-[#ff0055]">
                          <Heart size={16} className="fill-current" />
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <Link href={`/store/${item.product.store.slug}/${item.product.id}`} className="font-bold text-slate-900 hover:text-orange-500 transition-colors line-clamp-1 mb-1">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-slate-500 mb-3 line-clamp-2 flex-1">{item.product.description || "No description available"}</p>
                        
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                          <span className="font-bold text-slate-900 text-lg">฿{item.product.price.toLocaleString()}</span>
                          <Link href={`/store/${item.product.store.slug}/${item.product.id}`} className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors">
                            View Product
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
