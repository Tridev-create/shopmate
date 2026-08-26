import { prisma } from "@/lib/prisma";
import StorefrontView from "@/components/storefront/StorefrontView";

export default async function StorefrontPreview() {
  // Fetch available products
  const store = await prisma.store.findFirst({
    include: {
      products: {
        where: { status: "AVAILABLE" },
        orderBy: { id: "desc" },
      },
    },
  });

  const products = store?.products || [];

  return (
    <StorefrontView 
      store={store || { name: "Store Preview" }} 
      products={products} 
      shopSlug={store?.slug || ""} 
      isAdminView={true} 
    />
  );
}
