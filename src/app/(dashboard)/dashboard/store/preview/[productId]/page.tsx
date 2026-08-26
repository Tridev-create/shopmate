import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/storefront/ProductDetailView";

export default async function ProductDetailPreview({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { 
      store: true,
      consignor: true
    },
  });

  if (!product) {
    return notFound();
  }

  return (
    <ProductDetailView 
      product={product} 
      shopSlug={product.store?.slug || ""}
      isAdminView={true} 
    />
  );
}
