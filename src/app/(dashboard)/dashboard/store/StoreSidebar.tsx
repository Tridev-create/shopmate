"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  CreditCard,
  CircleUserRound
} from "lucide-react";

export default function StoreSidebar({ storeOwnerName }: { storeOwnerName: string }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard/store", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/store/preview", label: "Products", icon: Package },
    { href: "/dashboard/store/subscription", label: "Subscription", icon: CreditCard },
    { href: "#", label: "Account", icon: CircleUserRound },
  ];

  return (
    <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container shadow-sm border-r border-outline-variant z-50">
      <div className="p-6 border-b border-outline-variant flex items-center gap-3">
        <img alt="Store Owner Profile" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKGXb2nP__US_KCDWRl9zYZsjyRsK8xvxDa2iygySXdzZ3p-kpwOI5h9qeuX3e69fHTpi_4navVzyUqxzxTq1xMrw3ge69xW2zjseK_mzW-Qidyg1kzlYd6_2i4wBDtS9I5N0q_axY5DlVHeigtNIQlEWjDED5shn3jxJgHTlQWEEW7nLzsPhKfHWABZrw8stsr_oB8zOW9TQqZCKmg7N63wJ1TyKG0v0XV0P68RVFR3dAM8nfkKZj" />
        <div className="flex-1 min-w-0">
          <h2 className="text-headline-md font-headline-md text-primary truncate text-orange-500 font-semibold">{storeOwnerName}</h2>
          <p className="text-label-md font-label-md text-on-surface-variant">Active Session</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
          MAIN MENU
        </p>
        {navItems.map((item) => {
          const isDashboard = item.href === "/dashboard/store";
          const isActive = isDashboard 
            ? pathname === item.href 
            : pathname?.startsWith(item.href);

          return (
            <Link 
              key={item.href}
              href={item.href} 
              className={`flex items-center gap-3 px-3 py-3 rounded-lg font-bold transition-transform group ${
                isActive 
                  ? "bg-primary-container text-on-primary-container translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-variant hover:translate-x-1"
              }`}
            >
              <item.icon size={19} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
