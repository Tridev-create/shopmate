import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/storefront/ProductDetailView";
import CartIcon from "../CartIcon";
import AddToCartClient from "../AddToCartClient";
import AddToWishlistClient from "../AddToWishlistClient";
import { auth } from "@/auth";

export default async function PublicProductDetail({ params }: { params: Promise<{ slug: string; productId: string }> }) {
  const { slug, productId } = await params;

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { store: true },
  });

  // Verify the product belongs to the store slug
  if (!product || product.store.slug !== slug) {
    return notFound();
  }

  const session = await auth();
  const userId = session?.user?.id;

  let initialIsWishlisted = false;
  if (userId) {
    const wishlistItem = await prisma.wishlistItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId: product.id,
        },
      },
    });
    initialIsWishlisted = !!wishlistItem;
  }

  // Inject the actual functional buttons that the user's system relies on
  const customerActions = (
    <div className="flex flex-col gap-4">
      <AddToCartClient product={product} storeSlug={slug} />
      {/* We can still provide the native Buy Now link if they had it, 
          but usually AddToCart handles it, or we use a custom Buy Now logic. 
          I will include the 'Buy Now' button as a Link to checkout as in the mock, if needed, 
          but let's just render the actual AddToCartClient the user built. */}
    </div>
  );

  const headerActions = (
    <>
      <AddToWishlistClient 
        productId={product.id} 
        initialIsWishlisted={initialIsWishlisted} 
      />
      <CartIcon slug={slug} />
      <Link href="/dashboard/customer">
        <span className="flex items-center text-slate-600 hover:text-orange-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </span>
      </Link>
    </>
  );

  return (
    <ProductDetailView 
      product={product} 
      shopSlug={slug}
      isAdminView={false} 
      customerActions={customerActions}
      headerActions={headerActions}
    />
  );
}
