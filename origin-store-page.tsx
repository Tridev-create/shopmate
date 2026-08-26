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

  // For 'Outstanding Payments', calculating the amount of products with SOLD status (pending settlement)
  const pendingPayoutProducts = store.products.filter((p) => p.status === "SOLD");
  const totalPendingPayout = pendingPayoutProducts.reduce((acc, p) => acc + p.price - p.storeProfit, 0);

  const activeProductsCount = store.products.filter((p) => p.status === "AVAILABLE").length;
  const consignorsCount = store.products.reduce((acc, p) => acc.add(p.consignorId), new Set()).size;

  return (
    <div className="bg-surface text-on-surface flex min-h-screen">
      {/* SideNavBar (Store Owner version) */}
      <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container shadow-sm border-r border-outline-variant z-50">
        <div className="p-md border-b border-outline-variant flex items-center gap-sm">
          <img alt="Store Owner Profile" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKGXb2nP__US_KCDWRl9zYZsjyRsK8xvxDa2iygySXdzZ3p-kpwOI5h9qeuX3e69fHTpi_4navVzyUqxzxTq1xMrw3ge69xW2zjseK_mzW-Qidyg1kzlYd6_2i4wBDtS9I5N0q_axY5DlVHeigtNIQlEWjDED5shn3jxJgHTlQWEEW7nLzsPhKfHWABZrw8stsr_oB8zOW9TQqZCKmg7N63wJ1TyKG0v0XV0P68RVFR3dAM8nfkKZj" />
          <div>
            <h2 className="text-headline-md font-headline-md text-primary truncate">{store.owner?.name || "Store Manager"}</h2>
            <p className="text-label-md font-label-md text-on-surface-variant">Active Session</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-md px-base flex flex-col gap-xs">
          <Link href="/dashboard/store" className="flex items-center gap-sm px-sm py-sm rounded-lg bg-primary-container text-on-primary-container font-bold translate-x-1 transition-transform group">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="text-label-md font-label-md">Dashboard</span>
          </Link>
          <Link href="/dashboard/store/add" className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1">
            {/* <span className="material-symbols-outlined">inventory_2</span> */}
            <span className="text-label-md font-label-md">Products</span>
          </Link>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1" href="#">
            {/* <span className="material-symbols-outlined">handshake</span> */}
            <span className="text-label-md font-label-md">Consignors</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1" href="#">
            {/* <span className="material-symbols-outlined">receipt_long</span> */}
            <span className="text-label-md font-label-md">Orders</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1" href="#">
            {/* <span className="material-symbols-outlined">trending_up</span> */}
            <span className="text-label-md font-label-md">Sales</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1" href="#">
            {/* <span className="material-symbols-outlined">assessment</span> */}
            <span className="text-label-md font-label-md">Reports</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1" href="#">
            {/* <span className="material-symbols-outlined">card_membership</span> */}
            <span className="text-label-md font-label-md">Subscription</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant transition-transform group hover:translate-x-1 mt-auto" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-label-md font-label-md">Settings</span>
          </a>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-margin-mobile md:p-margin-desktop bg-surface min-h-screen overflow-x-hidden w-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-xl border-b border-surface-variant pb-md">
          <div>
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">Dashboard Overview</h1>
            <p className="text-body-md font-body-md text-on-surface-variant mt-xs">Welcome back, here's what's happening at {store.name} today.</p>
          </div>
          <div className="flex flex-wrap gap-sm">
            <ShareStoreButton storeSlug={store.slug} />
            <Link href="/dashboard/store/add" className="bg-primary-container text-on-primary-container px-md py-sm rounded-lg text-label-md font-label-md transition-colors shadow-sm hover:opacity-90 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">add</span> Add Product
            </Link>
          </div>
        </header>

        {/* Alerts Section */}
        {pendingPayoutProducts.length > 0 && (
          <div className="mb-xl bg-error-container border-l-4 border-error p-md rounded-r-lg shadow-sm flex items-start gap-sm">
            <span className="material-symbols-outlined text-error mt-xs" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
            <div>
              <h3 className="text-label-md font-label-md text-on-error-container font-bold">Outstanding Payments</h3>
              <p className="text-body-md font-body-md text-on-error-container mt-xs">You have {pendingPayoutProducts.length} consignor payouts pending review. Totaling α╕┐{totalPendingPayout.toLocaleString()}.</p>
            </div>
            <button className="ml-auto text-error font-bold text-label-md font-label-md hover:underline hidden sm:block">Review Now</button>
          </div>
        )}

        {/* Summary Cards Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mb-xl">
          {/* Total Revenue */}
          <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow border border-surface-variant/50 group">
            <div className="flex justify-between items-start mb-sm">
              <p className="text-label-md font-label-md text-on-surface-variant">Total Revenue</p>
              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                {/* <span className="material-symbols-outlined text-sm">payments</span> */}
              </div>
            </div>
            <h3 className="text-display-lg font-display-lg text-on-surface">α╕┐{totalRevenue.toLocaleString()}</h3>
            <p className="text-label-md font-label-md text-secondary mt-sm flex items-center gap-xs">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +12.5% from last week
            </p>
          </div>

          {/* Store Profit */}
          <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow border border-surface-variant/50">
            <div className="flex justify-between items-start mb-sm">
              <p className="text-label-md font-label-md text-on-surface-variant">Store Profit</p>
              <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                {/* <span className="material-symbols-outlined text-sm">account_balance_wallet</span> */}
              </div>
            </div>
            <h3 className="text-display-lg font-display-lg text-on-surface">α╕┐{totalStoreProfit.toLocaleString()}</h3>
            <p className="text-label-md font-label-md text-secondary mt-sm flex items-center gap-xs">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +8.2% from last week
            </p>
          </div>

          {/* Active Products */}
          <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow border border-surface-variant/50">
            <div className="flex justify-between items-start mb-sm">
              <p className="text-label-md font-label-md text-on-surface-variant">Active Products</p>
              <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                {/* <span className="material-symbols-outlined text-sm">inventory_2</span> */}
              </div>
            </div>
            <h3 className="text-display-lg font-display-lg text-on-surface">{activeProductsCount}</h3>
            <p className="text-label-md font-label-md text-on-surface-variant mt-sm">Total products: {store.products.length}</p>
          </div>

          {/* Consignors */}
          <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow border border-surface-variant/50">
            <div className="flex justify-between items-start mb-sm">
              <p className="text-label-md font-label-md text-on-surface-variant">Consignors</p>
              <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant">
                {/* <span className="material-symbols-outlined text-sm">handshake</span> */}
              </div>
            </div>
            <h3 className="text-display-lg font-display-lg text-on-surface">{consignorsCount}</h3>
            <p className="text-label-md font-label-md text-secondary mt-sm flex items-center gap-xs">
              <span className="material-symbols-outlined text-sm">person_add</span>
              +1 new this month
            </p>
          </div>
        </section>

        {/* Charts and Tables Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg mb-xl">
          {/* Chart Area */}
          <section className="lg:col-span-2 bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-variant/50">
            <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
              <h2 className="text-headline-md font-headline-md text-on-surface">Sales Performance</h2>
              <select className="bg-surface border border-outline-variant rounded-md text-label-md font-label-md px-sm py-xs text-on-surface focus:border-primary focus:ring-1 focus:ring-primary shadow-sm">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>
            {/* Simulated Chart */}
            <div className="h-64 w-full relative chart-grid rounded-lg border border-surface-variant flex items-end justify-between px-md pt-xl pb-0 group cursor-crosshair">
              {/* Y Axis Labels */}
              <div className="absolute left-2 top-2 bottom-6 flex flex-col justify-between text-xs text-on-surface-variant">
                <span>$3k</span>
                <span>$2k</span>
                <span>$1k</span>
                <span>$0</span>
              </div>
              {/* Chart Bars (Simulated Line) */}
              <div className="w-1/12 h-[30%] bg-primary-fixed rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$800</div></div>
              <div className="w-1/12 h-[50%] bg-primary-fixed rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$1,200</div></div>
              <div className="w-1/12 h-[45%] bg-primary-fixed rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$1,100</div></div>
              <div className="w-1/12 h-[70%] bg-primary-container rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$2,100</div></div>
              <div className="w-1/12 h-[60%] bg-primary-fixed rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$1,800</div></div>
              <div className="w-1/12 h-[85%] bg-primary-container rounded-t-sm hover:bg-primary transition-colors relative group-hover:opacity-50 hover:!opacity-100"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$2,500</div></div>
              <div className="w-1/12 h-[100%] bg-primary rounded-t-sm relative group-hover:opacity-50 hover:!opacity-100 shadow-[0_0_15px_rgba(255,140,0,0.5)]"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none">$3,000</div></div>
            </div>
            {/* X Axis Labels */}
            <div className="flex justify-between px-md mt-sm text-label-md font-label-md text-on-surface-variant">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </section>

          {/* Best Selling Products */}
          <section className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-variant/50 flex flex-col">
            <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
              <h2 className="text-headline-md font-headline-md text-on-surface">Top Products</h2>
              <button className="text-primary hover:underline text-label-md font-label-md">View All</button>
            </div>
            <div className="flex-1 flex flex-col gap-sm">
              {soldProducts.slice(0, 3).map((p, index) => (
                <div key={index} className="flex items-center gap-sm p-sm hover:bg-surface-container rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant group">
                  <div className="w-12 h-12 rounded object-cover shadow-sm bg-surface-variant flex items-center justify-center text-on-surface-variant">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover rounded" />
                    ) : (
                      <span className="material-symbols-outlined">image</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-label-md font-label-md text-on-surface truncate group-hover:text-primary transition-colors">{p.name}</h4>
                    <p className="text-xs text-on-surface-variant truncate">Consignor: {p.consignor?.name}</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-price-display font-price-display text-on-surface">α╕┐{p.price}</span>
                  </div>
                </div>
              ))}
              {soldProducts.length === 0 && (
                <div className="text-center py-4 text-on-surface-variant text-sm">No sold products yet.</div>
              )}
            </div>
          </section>
        </div>

        {/* Recent Orders / Products Table */}
        <section className="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-variant/50 overflow-hidden mb-xl">
          <div className="p-md border-b border-surface-variant flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-center bg-surface-container/30">
            <h2 className="text-headline-md font-headline-md text-on-surface">Consigned Products & Status</h2>
            <div className="flex gap-sm">
              <div className="relative hidden sm:block">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
                <input className="pl-10 pr-sm py-xs border border-outline-variant rounded-md text-label-md font-label-md focus:border-primary focus:ring-1 focus:ring-primary shadow-sm w-48" placeholder="Search products..." type="text" />
              </div>
              <button className="bg-surface border border-outline-variant text-on-surface px-sm py-xs rounded-md text-label-md font-label-md hover:bg-surface-variant transition-colors shadow-sm flex items-center gap-xs">
                <span className="material-symbols-outlined text-sm">filter_list</span> Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-surface-container-low border-b border-surface-variant">
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap pl-md">Product</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap">Consignor</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap text-right">Selling Price</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap text-right">Store Share</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap text-right">Payout Amount</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap text-center">Status</th>
                  <th className="p-sm text-label-md font-label-md text-on-surface-variant whitespace-nowrap text-right pr-md">Action</th>
                </tr>
              </thead>
              <tbody className="text-body-md font-body-md divide-y divide-surface-variant">
                {store.products.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="p-sm pl-md font-bold text-primary truncate max-w-[200px]">{item.name}</td>
                    <td className="p-sm">{item.consignor?.name || "Unknown"}</td>
                    <td className="p-sm text-right font-price-display text-on-surface">α╕┐{item.price.toLocaleString()}</td>
                    <td className="p-sm text-right text-on-surface-variant">α╕┐{item.storeProfit.toLocaleString()}</td>
                    <td className="p-sm text-right font-bold text-primary-container">α╕┐{(item.price - item.storeProfit).toLocaleString()}</td>
                    <td className="p-sm text-center">
                      {item.status === "AVAILABLE" && <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-2 py-1 rounded-full text-xs font-bold border border-tertiary/20 inline-flex items-center gap-xs"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Available</span>}
                      {item.status === "SOLD" && <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-2 py-1 rounded-full text-xs font-bold border border-secondary/20 inline-flex items-center gap-xs"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Sold (Pending)</span>}
                      {item.status === "SETTLED" && <span className="bg-surface-container-high text-on-surface px-2 py-1 rounded-full text-xs font-bold border border-outline-variant inline-flex items-center gap-xs"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Settled</span>}
                    </td>
                    <td className="p-sm text-right pr-md">
                      {item.status === "SOLD" ? (
                        <form action={markProductAsSettled.bind(null, item.id)}>
                          <button type="submit" className="bg-primary text-on-primary px-3 py-1.5 rounded-md text-xs font-medium hover:opacity-90 transition-opacity shadow-sm">
                            Confirm Payout
                          </button>
                        </form>
                      ) : (
                        <span className="text-on-surface-variant text-sm">-</span>
                      )}
                    </td>
                  </tr>
                ))}
                {store.products.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-on-surface-variant">
                      No consigned items at the moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-sm border-t border-surface-variant text-center bg-surface-container/30">
            <button className="text-primary font-label-md text-label-md hover:underline">View All Products</button>
          </div>
        </section>

        {/* Floating Preview Button */}
        <Link
          href="/dashboard/store/preview"
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-6 py-4 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary font-medium rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          <span className="material-symbols-outlined">visibility</span>
          Preview Storefront
        </Link>
      </main>
    </div>
  );
}
