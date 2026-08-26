import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import DeleteProductButton from "./DeleteProductButton";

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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar / Header area */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link 
            href="/dashboard/store" 
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium"
          >
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>
          <div className="text-xl font-bold tracking-tight">
            {/* {store?.name || "Storefront Preview"} */}
          </div>
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 text-slate-900">Just For You</h2>
        
        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {products.map((product, i) => {
            // Mock data for realism based on the provided design
            const mockOriginalPrice = product.price * (1 + Math.random() * 2 + 0.5); // Randomly 1.5x to 3.5x higher
            const discountPercent = Math.round(((mockOriginalPrice - product.price) / mockOriginalPrice) * 100);
            const reviewCount = Math.floor(Math.random() * 200) + 5;
            const stars = Math.floor(Math.random() * 2) + 4; // 4 or 5 stars

            return (
              <Link 
                href={`/dashboard/store/preview/${product.id}`}
                key={product.id} 
                className="relative bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden transition-all group flex flex-col cursor-pointer hover:shadow-xl hover:shadow-slate-200 hover:-translate-y-0.5"
              >
                {/* Delete Button (Only visible on hover) */}
                <DeleteProductButton productId={product.id} />

                {/* Image Area */}
                <div className="relative aspect-square bg-white w-full flex items-center justify-center p-2">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center text-slate-500">
                      <span className="text-xs font-semibold">NO IMAGE</span>
                    </div>
                  )}
                  
                  {/* Mock Free Gift Tag */}
                  {i % 3 === 0 && (
                    <div className="absolute bottom-0 left-0 bg-red-600 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 z-10">
                      ฟรี
                    </div>
                  )}
                </div>

                {/* Info Area */}
                <div className="p-3 flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-slate-800 text-[13px] leading-[1.3] line-clamp-2 mb-2 group-hover:text-slate-900 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto">
                    {/* Price */}
                    <div className="flex items-baseline gap-1">
                      <span className="text-orange-600 text-lg font-semibold tracking-tight">
                        ฿{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    
                    {/* Discount & Original Price */}
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-slate-500 text-[11px] line-through">
                        ฿{mockOriginalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-orange-700 text-[10px] font-medium px-1 bg-orange-50 border border-slate-200 rounded-sm">
                        -{discountPercent}%
                      </span>
                    </div>

                    {/* Reviews */}
                    <div className="flex items-center gap-1 mt-2">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            size={10} 
                            fill={star <= stars ? "currentColor" : "transparent"} 
                            className={star <= stars ? "text-yellow-400" : "text-[#555]"}
                          />
                        ))}
                      </div>
                      <span className="text-[#888] text-[11px]">
                        ({reviewCount})
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
          
          {products.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-500 flex flex-col items-center">
              <div className="w-16 h-16 mb-4 border-2 border-slate-700 rounded-full flex items-center justify-center opacity-50">
                <span className="text-2xl">📦</span>
              </div>
              <p className="text-lg">No available products to display.</p>
              <p className="text-sm mt-1">Upload some products from the dashboard to see them here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
