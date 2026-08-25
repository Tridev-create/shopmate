import Link from 'next/link';
import {
  CircleUserRound,
  LayoutDashboard,
  Package,
  CreditCard,
} from "lucide-react";

export default function SubscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-50 min-h-screen flex font-sans">
      {/* SideNavBar (Matching Beam's style) */}
      <aside className="hidden min-h-screen w-64 shrink-0 border-r border-orange-100 bg-white md:flex md:flex-col fixed left-0 top-0 z-40">
        <nav className="flex-1 px-4 py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </p>

          <Link
            href="/dashboard/store"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition text-slate-600 hover:bg-slate-50 hover:text-orange-500"
          >
            <LayoutDashboard size={19} />
            <span className="text-sm">Dashboard</span>
          </Link>

          <Link
            href="#"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition text-slate-600 hover:bg-slate-50 hover:text-orange-500"
          >
            <Package size={19} />
            <span className="text-sm">Products</span>
          </Link>

          <Link
            href="/dashboard/store/subscription"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition bg-orange-50 text-orange-600"
          >
            <CreditCard size={19} />
            <span className="text-sm">Subscription</span>
          </Link>
          
          <Link
            href="#"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50 hover:text-orange-500"
          >
            <CircleUserRound size={19} />
            <span className="text-sm">Account</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 bg-slate-50 min-h-screen min-w-0">
        <div className="mx-auto max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
}
