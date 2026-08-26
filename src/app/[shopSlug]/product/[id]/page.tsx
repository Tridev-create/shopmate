import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/storefront/ProductDetailView";

export default async function CustomerProductDetail({ params }: { params: Promise<{ shopSlug: string; id: string }> }) {
  const { shopSlug, id } = await params;
  
  const product = await prisma.product.findUnique({
    where: { id: id },
    include: { 
      store: true,
      consignor: true
    },
  });

  // Ensure the product belongs to the store
  if (!product || product.store.slug !== shopSlug) {
    return notFound();
  }

  return (
    <ProductDetailView 
      product={product} 
      shopSlug={shopSlug}
      isAdminView={false} 
    />
  );
}
