import { prisma } from "@/lib/prisma";
import StoreSidebar from "@/components/StoreSidebar";
import {
  PackageSearch,
  CircleDollarSign,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default async function StoreOwnerDashboard() {
  const products = await prisma.product.findMany({
    include: {
      store: true,
      consignor: true,
    },
    orderBy: {
      id: "desc",
    },
    take: 100,
  });

  // =========================
  // Summary Data
  // =========================

  const totalSales = products
    .filter((p) => p.status === "SOLD")
    .reduce((acc, p) => acc + p.price, 0);

  const totalProducts = products.length;

  const soldProducts = products.filter(
    (p) => p.status === "SOLD",
  ).length;

  const availableProducts = products.filter(
    (p) => p.status === "AVAILABLE",
  ).length;

  const processingProducts = products.filter(
    (p) => p.status === "PROCESSING",
  ).length;

  // =========================
  // Revenue by Store
  // =========================

  const storeRevenue = products
    .filter((p) => p.status === "SOLD")
    .reduce(
      (acc, p) => {
        const storeName = p.store?.name || "Unknown Store";

        if (!acc[storeName]) {
          acc[storeName] = 0;
        }

        acc[storeName] += p.price;

        return acc;
      },
      {} as Record<string, number>,
    );

  const storeRevenueList = Object.entries(storeRevenue)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // =========================
  // Revenue by Category
  // =========================

  const categoryRevenue = products
    .filter((p) => p.status === "SOLD")
    .reduce(
      (acc, p) => {
        const category = p.category || "Others";

        if (!acc[category]) {
          acc[category] = 0;
        }

        acc[category] += p.price;

        return acc;
      },
      {} as Record<string, number>,
    );

  const categoryRevenueList = Object.entries(categoryRevenue)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <StoreSidebar />
      <main className="min-w-0 flex-1 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* =========================
            Header
        ========================= */}

        <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              Store Dashboard
            </h1>

            <p className="text-slate-500 mt-1 text-sm">
              Overview of your store sales, products and revenue.
            </p>
          </div>

          {/* Filters */}

          <div className="flex flex-wrap gap-2">
            <select className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-orange-200">
              <option>Date Range</option>
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>

            <select className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-orange-200">
              <option>All Stores</option>

              {[...new Set(products.map((p) => p.store?.name))]
                .filter(Boolean)
                .map((storeName) => (
                  <option key={storeName}>{storeName}</option>
                ))}
            </select>

            <select className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-orange-200">
              <option>All Categories</option>

              {[...new Set(products.map((p) => p.category))]
                .filter(Boolean)
                .map((category) => (
                  <option key={category}>{category}</option>
                ))}
            </select>
          </div>
        </div>

        {/* =========================
            Summary Cards
        ========================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {/* Total Sales */}

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-5 border border-orange-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                <CircleDollarSign size={22} />
              </div>

              <TrendingUp size={20} className="text-orange-400" />
            </div>

            <p className="text-sm text-slate-500 mt-4">Total Sales</p>

            <p className="text-2xl font-bold text-slate-800 mt-1">
              ฿{totalSales.toLocaleString()}
            </p>

            <p className="text-xs text-orange-600 mt-1">
              +12.5% from last month
            </p>
          </div>

          {/* Total Products */}

          <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-5 border border-sky-100 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-sky-500 flex items-center justify-center text-white">
              <PackageSearch size={22} />
            </div>

            <p className="text-sm text-slate-500 mt-4">Total Products</p>

            <p className="text-2xl font-bold text-slate-800 mt-1">
              {totalProducts.toLocaleString()}
            </p>

            <p className="text-xs text-sky-600 mt-1">All consigned products</p>
          </div>

          {/* Products Sold */}

          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-5 border border-emerald-100 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
              <ShoppingBag size={22} />
            </div>

            <p className="text-sm text-slate-500 mt-4">Products Sold</p>

            <p className="text-2xl font-bold text-slate-800 mt-1">
              {soldProducts}
            </p>

            <p className="text-xs text-emerald-600 mt-1">Successfully sold</p>
          </div>

          {/* Available Products */}

          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-5 border border-yellow-100 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-yellow-400 flex items-center justify-center text-white">
              <CheckCircle2 size={22} />
            </div>

            <p className="text-sm text-slate-500 mt-4">Available Products</p>

            <p className="text-2xl font-bold text-slate-800 mt-1">
              {availableProducts}
            </p>

            <p className="text-xs text-yellow-600 mt-1">Currently available</p>
          </div>
        </div>

        {/* =========================
            Analytics Section
        ========================= */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Overview */}

          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-lg text-slate-800">
                  Sales Overview
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Sales performance over time
                </p>
              </div>

              <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-500">
                <option>Monthly</option>
                <option>Weekly</option>
                <option>Yearly</option>
              </select>
            </div>

            {/* Sales Chart */}

            <div className="h-64 flex items-end gap-4 px-4">
              {[35, 55, 42, 68, 52, 78, 65, 90, 72, 85, 75, 95].map(
                (height, index) => (
                  <div
                    key={index}
                    className="flex-1 flex flex-col justify-end items-center gap-2"
                  >
                    <div
                      className="w-full max-w-[35px] bg-gradient-to-t from-orange-500 to-yellow-400 rounded-t-lg"
                      style={{
                        height: `${height}%`,
                      }}
                    />

                    <span className="text-[10px] text-slate-400">
                      {index + 1}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Product Status */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-lg text-slate-800">
              Product Status
            </h2>

            <p className="text-sm text-slate-400 mt-1 mb-6">
              Current product overview
            </p>

            <div className="space-y-5">
              {/* Available */}

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Available</span>

                  <span className="font-semibold text-slate-800">
                    {availableProducts}
                  </span>
                </div>

                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-500 rounded-full"
                    style={{
                      width: `${
                        totalProducts
                          ? (availableProducts / totalProducts) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Processing */}

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Processing</span>

                  <span className="font-semibold text-slate-800">
                    {processingProducts}
                  </span>
                </div>

                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{
                      width: `${
                        totalProducts
                          ? (processingProducts / totalProducts) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Sold */}

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Sold</span>

                  <span className="font-semibold text-slate-800">
                    {soldProducts}
                  </span>
                </div>

                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{
                      width: `${
                        totalProducts ? (soldProducts / totalProducts) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Total */}

            <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100">
              <div className="flex items-center gap-2 text-orange-600">
                <PackageSearch size={18} />

                <span className="font-medium text-sm">Total Products</span>
              </div>

              <p className="text-2xl font-bold text-slate-800 mt-1">
                {totalProducts}
              </p>
            </div>
          </div>
        </div>

        {/* =========================
            Revenue Section
        ========================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue by Store */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <Store className="text-orange-500" size={20} />

              <div>
                <h2 className="font-semibold text-lg text-slate-800">
                  Revenue by Store
                </h2>

                <p className="text-sm text-slate-400">
                  Revenue generated from each store
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {storeRevenueList.length > 0 ? (
                storeRevenueList.map(([storeName, revenue]) => {
                  const maxRevenue = storeRevenueList[0][1];

                  return (
                    <div key={storeName}>
                      <div className="flex justify-between mb-2 text-sm">
                        <span className="font-medium text-slate-600">
                          {storeName}
                        </span>

                        <span className="font-semibold text-slate-800">
                          ฿{revenue.toLocaleString()}
                        </span>
                      </div>

                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded-full"
                          style={{
                            width: `${(revenue / maxRevenue) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-slate-400 py-8">
                  No revenue data available.
                </p>
              )}
            </div>
          </div>

          {/* Revenue by Category */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <CircleDollarSign className="text-sky-500" size={20} />

              <div>
                <h2 className="font-semibold text-lg text-slate-800">
                  Revenue by Category
                </h2>

                <p className="text-sm text-slate-400">
                  Revenue by product category
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {categoryRevenueList.length > 0 ? (
                categoryRevenueList.map(([category, revenue]) => {
                  const maxRevenue = categoryRevenueList[0][1];

                  return (
                    <div key={category}>
                      <div className="flex justify-between mb-2 text-sm">
                        <span className="font-medium text-slate-600">
                          {category}
                        </span>

                        <span className="font-semibold text-slate-800">
                          ฿{revenue.toLocaleString()}
                        </span>
                      </div>

                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-500 rounded-full"
                          style={{
                            width: `${(revenue / maxRevenue) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-slate-400 py-8">
                  No category data available.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* =========================
            Consigned Products Table
        ========================= */}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {/* Table Header */}

          <div className="px-6 py-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-lg text-slate-800">
                Consigned Products
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Products currently managed in your stores
              </p>
            </div>

            <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
              View All →
            </button>
          </div>

          {/* Table */}

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-sm text-slate-500">
                  <th className="px-6 py-4 font-medium">Product</th>

                  <th className="px-6 py-4 font-medium">Store</th>

                  <th className="px-6 py-4 font-medium">Consignor</th>

                  <th className="px-6 py-4 font-medium text-right">Price</th>

                  <th className="px-6 py-4 font-medium">Category</th>

                  <th className="px-6 py-4 font-medium text-center">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {products.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-orange-50/40 transition-colors"
                  >
                    {/* Product */}

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                          <PackageSearch size={18} className="text-slate-400" />
                        </div>

                        <div>
                          <div className="font-medium text-slate-800">
                            {item.name}
                          </div>

                          <div className="text-xs text-slate-400 mt-1 line-clamp-1">
                            {item.description || "No description"}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Store */}

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Store size={15} className="text-orange-400" />

                        {item.store?.name || "Unknown Store"}
                      </div>
                    </td>

                    {/* Consignor */}

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users size={15} className="text-sky-400" />

                        {item.consignor?.name || "Unknown"}
                      </div>
                    </td>

                    {/* Price */}

                    <td className="px-6 py-4 text-right font-medium text-slate-700">
                      ฿{item.price.toLocaleString()}
                    </td>

                    {/* Category */}

                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                        {item.category || "Others"}
                      </span>
                    </td>

                    {/* Status */}

                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                          item.status === "AVAILABLE"
                            ? "bg-sky-50 text-sky-700 border-sky-200"
                            : item.status === "PROCESSING"
                              ? "bg-orange-50 text-orange-700 border-orange-200"
                              : item.status === "SOLD"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        {item.status === "AVAILABLE" && (
                          <CheckCircle2 size={12} />
                        )}

                        {item.status === "PROCESSING" && <Clock size={12} />}

                        {item.status === "SOLD" && <ShoppingBag size={12} />}

                        {item.status === "SOLD"
                          ? "Sold"
                          : item.status === "AVAILABLE"
                            ? "Available"
                            : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}

                {/* Empty State */}

                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      No consigned products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </main>
    </div>
  );
}
