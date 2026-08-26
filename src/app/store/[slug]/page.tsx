import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import StorefrontView from "@/components/storefront/StorefrontView";
import CartIcon from "./CartIcon";
import Link from "next/link";

interface PublicStorefrontProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string }>;
}

export default async function PublicStorefront({ params, searchParams }: PublicStorefrontProps) {
  const { slug } = await params;
  const { q: query } = await searchParams;
  
  // Fetch store and available products
  const store = await prisma.store.findUnique({
    where: { slug },
    include: {
      products: {
        where: {
          status: "AVAILABLE",
          ...(query
            ? {
                name: {
                  contains: query,
                  mode: "insensitive",
                },
              }
            : {}),
        },
        orderBy: { id: "desc" },
      },
    },
  });

  if (!store) return notFound();

  return (
    <div className="relative">
      {/* We overlay the custom CartIcon here to preserve original cart state flow, or inject it via a future prop.
          For now, StorefrontView has its own mock header, but we can put a floating cart button if needed. 
          Actually, we should pass CartIcon to the StorefrontView later if needed. For now we use the shared UI. */}
      <StorefrontView 
        store={store} 
        products={store.products || []} 
        shopSlug={store.slug} 
        isAdminView={false} 
        headerActions={
          <>
            <CartIcon slug={store.slug} />
            <Link href="/dashboard/customer">
              <span className="flex items-center text-slate-600 hover:text-orange-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
            </Link>
          </>
        }
      />
    </div>
  );
}
