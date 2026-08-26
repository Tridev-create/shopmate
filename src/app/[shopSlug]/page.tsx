import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import StorefrontView from "@/components/storefront/StorefrontView";

interface StorefrontProps {
  params: Promise<{ shopSlug: string }>;
  searchParams: Promise<{ q?: string }>;
}

export default async function StorefrontPage({ params, searchParams }: StorefrontProps) {
  const { shopSlug } = await params;
  const { q: query } = await searchParams;

  const store = await prisma.store.findUnique({
    where: { slug: shopSlug },
    include: {
      products: {
        where: { status: "AVAILABLE" },
        ...(query
            ? {
                name: {
                  contains: query,
                  mode: "insensitive", // ค้นหาแบบไม่สนตัวอักษรเล็ก-ใหญ่
                },
              }
            : {}),
      },
    },
  });

  if (!store) notFound();

  return (
    <StorefrontView 
      store={store} 
      products={store.products} 
      shopSlug={store.slug} 
      isAdminView={false} 
    />
  );
}
