import {
  CircleUserRound,
  LayoutDashboard,
  Package,
} from "lucide-react";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
];

export default function StoreSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-orange-100 bg-white md:flex md:flex-col">
      <nav className="flex-1 px-4 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        {menuItems.map(({ href, label, icon: Icon }, index) => (
          <a
            key={href}
            href={href}
            className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition ${
              index === 0
                ? "bg-orange-50 text-orange-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-orange-500"
            }`}
          >
            <Icon size={19} />
            <span className="text-sm">{label}</span>
          </a>
        ))}

        <a
          href="/account"
          className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50 hover:text-orange-500"
        >
          <CircleUserRound size={19} />
          <span className="text-sm">Account</span>
        </a>
      </nav>
    </aside>
  );
}
