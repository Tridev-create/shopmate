import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star, MapPin, Truck, ShieldCheck, Share2, Heart, Minus, Plus, QrCode } from "lucide-react";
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

  // Mock data for UI realism
  const mockOriginalPrice = product.price * 1.75;
  const discountPercent = Math.round(((mockOriginalPrice - product.price) / mockOriginalPrice) * 100);
  const reviewCount = 135;
  const rating = 4.8;

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#e0e0e0] font-sans pb-20">
      {/* Header */}
      <div className="bg-[#121212] border-b border-[#333] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link 
            href={`/store/${slug}`}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft size={18} /> Back to {product.store.name}
          </Link>
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ff0055] to-orange-500 flex items-center justify-center text-white text-sm">
              {/* {product.store.name.charAt(0)} */}
            </span>
            {'Audy Store'}
          </div>
          <div className="w-24 flex justify-end">
            <CartIcon slug={slug} />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="bg-[#222222] rounded-sm p-4 md:p-6 shadow-xl border border-[#333]">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: Images */}
            <div className="md:col-span-5 flex flex-col gap-4">
              {/* Main Image */}
              <div className="aspect-square bg-white w-full rounded-sm flex items-center justify-center p-4 relative overflow-hidden">
                {product.imageUrl ? (
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-slate-300 font-semibold text-xl">NO IMAGE</div>
                )}
              </div>

              {/* Thumbnails (Mock) */}
              <div className="flex gap-2">
                <div className="w-16 h-16 border-2 border-[#ff0055] p-1 bg-white cursor-pointer rounded-sm">
                  {product.imageUrl && <img src={product.imageUrl} className="w-full h-full object-contain" />}
                </div>
                <div className="w-16 h-16 border-2 border-transparent hover:border-[#555] p-1 bg-white cursor-pointer transition-colors rounded-sm opacity-60">
                  {product.imageUrl && <img src={product.imageUrl} className="w-full h-full object-contain" />}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Product Details */}
            <div className="md:col-span-7 flex flex-col relative">
              
              {/* App Download / QR Mock Top Right */}
              <div className="absolute top-0 right-0 hidden md:flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100">
                <QrCode size={24} />
                <span className="text-[10px]">App</span>
              </div>

              {/* Title */}
              <h1 className="text-xl md:text-2xl font-medium text-white leading-snug pr-12">
                {product.name}
              </h1>

              {/* Ratings & Brand */}
              <div className="flex items-center gap-4 mt-3 pb-4 border-b border-[#333]">
                <div className="flex items-center gap-1">
                  <div className="flex text-[#faca51]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={14} fill={star <= Math.floor(rating) ? "currentColor" : "transparent"} className="text-[#faca51]" />
                    ))}
                  </div>
                  <span className="text-[#0099ff] text-sm ml-1 hover:underline cursor-pointer">{rating} ({reviewCount})</span>
                </div>
                <div className="text-[#888] text-sm">
                  Brand: <span className="text-[#0099ff] hover:underline cursor-pointer">No Brand</span> | <span className="text-[#0099ff] hover:underline cursor-pointer">More Bedding from {product.store.name}</span>
                </div>
              </div>

              {/* Price Block */}
              <div className="py-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-[#f50057] text-4xl font-bold tracking-tight">
                    <span className="text-2xl mr-1">฿</span>
                    {product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[#757575] text-sm line-through">
                    ฿{mockOriginalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="text-white text-xs font-semibold px-1 bg-[#1a1a1a] border border-[#f50057] rounded-sm">
                    -{discountPercent}%
                  </span>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="flex flex-col md:flex-row py-4 border-y border-[#333] gap-4">
                <div className="w-24 text-sm text-[#888]">Delivery Options:</div>
                <div className="flex-1 text-sm flex flex-col gap-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={18} className="text-[#888] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[#ccc]">ปทุมวัน/ Pathum Wan in กรุงเทพมหานคร/ Bangkok, 10110 <span className="text-[#0099ff] cursor-pointer hover:underline ml-1">CHANGE</span></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Truck size={18} className="text-[#0099ff] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white font-medium">Guaranteed by Tomorrow <span className="text-[#0099ff] ml-1">&gt;</span></p>
                      <p className="text-[#aaa] text-xs mt-1">Standard, with shipping fee ฿29.00</p>
                      <p className="text-[#aaa] text-xs mt-1">Enjoy free shipping promotion with minimum spend ฿999.00 in certain area from {product.store.name}.</p>
                    </div>
                  </div>
                </div>
              </div>



              {/* Variations (Mock) */}
              <div className="flex flex-col md:flex-row py-4 gap-4 mt-2">
                <div className="w-24 text-sm text-[#888] pt-2">Color:</div>
                <div className="flex-1">
                  <div className="text-sm text-[#ccc] mb-2">White</div>
                  <button className="border border-[#ff0055] bg-[#333] text-white px-3 py-1.5 rounded-sm flex items-center gap-2 text-sm">
                    <div className="w-6 h-6 bg-white border border-[#444] rounded-sm"></div>
                    White
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row pb-4 gap-4">
                <div className="w-24 text-sm text-[#888] pt-2">Bedding Size:</div>
                <div className="flex-1">
                  <div className="text-sm text-[#ccc] mb-2">Single</div>
                  <button className="border border-[#ff0055] bg-[#333] text-white px-5 py-1.5 rounded-sm text-sm">
                    Single
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <div className="flex-1">
                  <AddToCartClient 
                    product={{
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      imageUrl: product.imageUrl
                    }}
                    slug={slug}
                  />
                </div>
                <AddToWishlistClient 
                  productId={product.id} 
                  initialIsWishlisted={initialIsWishlisted} 
                />
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
