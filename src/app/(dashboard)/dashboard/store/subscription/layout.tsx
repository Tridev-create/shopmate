import Link from 'next/link';

export default function SubscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex">
      {/* SideNavBar (Shared Component) */}
      <nav className="h-screen w-64 fixed left-0 top-0 bg-surface-container shadow-sm flex-col py-md px-base border-r border-outline-variant z-40 md:flex hidden">
        <div className="mb-xl px-sm flex items-center gap-xs">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-on-primary font-display-lg text-xl shadow-sm">
            SM
          </div>
          <span className="font-display-lg text-xl font-bold text-on-surface tracking-tight">ShopMate</span>
        </div>
        <div className="flex items-center gap-sm mb-lg px-sm">
          <div className="w-10 h-10 rounded-full bg-surface-variant overflow-hidden shrink-0">
            <img
              className="w-full h-full object-cover"
              alt="Store Manager Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZdHaUrIYK5suBoURarp6dOLSR8yrjqjgGr3z_-jCZAEBkXQlQAPgTOLLz3wLGKUS_-2YF1_rjwnYldZlc4AGH4pTogISae5X7j5V9_XLalCZIbo1wAlZx1dQ9w-iTLfn4YEngHzrm2lWC0By_3H0BoEhIEntTqKpRNw3ctqLg_fCR3Lw9yz6hnyg3hhXlzKFqJxytD3cEbWenmsDFzVKyAZqXrSdr11U1XeRqjAdhTSzvlFtajqPn"
            />
          </div>
          <div className="overflow-hidden">
            <div className="font-label-md text-label-md text-on-surface truncate">
              Store Manager
            </div>
            <div className="font-body-md text-body-md text-on-surface-variant text-sm truncate">
              Active Session
            </div>
          </div>
        </div>
        <ul className="flex-1 space-y-xs overflow-y-auto">
          <li>
            <Link
              href="/dashboard/store"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-label-md text-label-md">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">inventory_2</span>
              <span className="font-label-md text-label-md">Products</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">handshake</span>
              <span className="font-label-md text-label-md">Consignors</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">receipt_long</span>
              <span className="font-label-md text-label-md">Orders</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">trending_up</span>
              <span className="font-label-md text-label-md">Sales</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">assessment</span>
              <span className="font-label-md text-label-md">Reports</span>
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/store/subscription"
              className="flex items-center gap-sm px-sm py-sm bg-primary-container text-on-primary-container rounded-lg font-bold"
            >
              <span className="material-symbols-outlined">card_membership</span>
              <span className="font-label-md text-label-md">Subscription</span>
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors"
            >
              <span className="material-symbols-outlined">settings</span>
              <span className="font-label-md text-label-md">Settings</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-margin-mobile md:p-margin-desktop bg-background min-h-screen">
        {children}
      </main>
    </div>
  );
}
