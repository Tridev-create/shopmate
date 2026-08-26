import StoreSidebar from "./StoreSidebar";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  // Fetch store data to pass the store owner name to the sidebar.
  // In a real app, you would fetch based on session/user ID.
  const store = await prisma.store.findFirst({
    include: {
      owner: true,
    },
  });

  if (!store) {
    // If no store exists, you might want to redirect to a creation page or handle it gracefully.
    return <div>Store not found</div>;
  }

  return (
    <div className="bg-surface text-on-surface flex min-h-screen font-sans">
      <StoreSidebar storeOwnerName={store.owner?.name || "Store Manager"} />
      <div className="flex-1 min-w-0 flex flex-col md:ml-64 w-full">
        <main className="flex-1 p-margin-mobile md:p-margin-desktop bg-surface min-h-screen overflow-x-hidden w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
