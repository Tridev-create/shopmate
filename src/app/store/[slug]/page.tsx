import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Star } from "lucide-react";
import { notFound } from "next/navigation";
import CartIcon from "./CartIcon";
import SearchBar from "@/components/SearchBar";
import { Suspense } from "react";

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



  // {store.name}


  if (!store) return notFound();

  const products = store.products || [];

  return (
    <div className="min-h-screen bg-[#191919] text-white">
      {/* Navbar / Header area */}
      <div className="bg-[#121212] border-b border-[#333] sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ff0055] to-orange-500 flex items-center justify-center text-white text-sm">
              {store.name.charAt(0)}
            </span>

            {store.name}

          </div>

          <SearchBar defaultValue={query} />

          <div className="flex items- gap-4">
            {/* <div className="text-sm text-slate-400">Official Store</div> */}
            <CartIcon slug={slug} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 text-[#f8f8f8]">Just For You</h2>
        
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
                href={`/store/${slug}/${product.id}`}
                key={product.id} 
                className="bg-[#222] border border-[#333] hover:border-[#555] rounded-2xl overflow-hidden transition-all group flex flex-col cursor-pointer hover:shadow-xl hover:shadow-black/50 hover:-translate-y-0.5"
              >
                {/* Image Area */}
                <div className="relative aspect-square bg-white w-full flex items-center justify-center p-2">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center text-slate-300">
                      <span className="text-xs font-semibold">NO IMAGE</span>
                    </div>
                  )}
                  
                  {/* Mock Free Gift Tag */}
                  {i % 3 === 0 && (
                    <div className="absolute bottom-0 left-0 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 z-10">
                      ฟรี
                    </div>
                  )}
                </div>

                {/* Info Area */}
                <div className="p-3 flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-[#e0e0e0] text-[13px] leading-[1.3] line-clamp-2 mb-2 group-hover:text-white transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto">
                    {/* Price */}
                    <div className="flex items-baseline gap-1">
                      <span className="text-[#ff0055] text-lg font-semibold tracking-tight">
                        ฿{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    
                    {/* Discount & Original Price */}
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[#757575] text-[11px] line-through">
                        ฿{mockOriginalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-[#e8e8e8] text-[10px] font-medium px-1 bg-[#1a1a1a] border border-[#333] rounded-sm">
                        -{discountPercent}%
                      </span>
                    </div>

                    {/* Reviews */}
                    <div className="flex items-center gap-1 mt-2">
                      <div className="flex text-[#faca51]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            size={10} 
                            fill={star <= stars ? "currentColor" : "transparent"} 
                            className={star <= stars ? "text-[#faca51]" : "text-[#555]"}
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
