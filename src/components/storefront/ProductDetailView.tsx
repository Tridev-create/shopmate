import Link from "next/link";
import { ArrowLeft, ZoomIn, Star, MapPin, Truck, Share2, Heart } from "lucide-react";
import React from "react";

interface ProductDetailViewProps {
  product: any;
  shopSlug: string;
  isAdminView?: boolean;
  headerActions?: React.ReactNode;
  customerActions?: React.ReactNode;
}

export default function ProductDetailView({ 
  product, 
  shopSlug, 
  isAdminView = false,
  headerActions,
  customerActions
}: ProductDetailViewProps) {
  // Common Data
  const mockOriginalPrice = product.price * 1.25;
  const sku = `SKU: ${product.id.substring(product.id.length - 10).toUpperCase()}`;
  
  // Admin Specific Data
  const costPrice = product.consignorAmount || 0; 
  const marginValue = product.storeProfit || 0;
  const marginPercent = product.price > 0 ? ((marginValue / product.price) * 100).toFixed(1) : "0.0";
  const addedDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(product.createdAt);
  const storeSharePercent = product.commissionType === "PERCENTAGE" ? product.commissionRate : ((product.commissionRate / product.price) * 100) || 0;
  const consignorSharePercent = 100 - storeSharePercent;

  // Customer Specific Data
  const rating = 4.8;
  const reviewCount = 135;
  const discountPercent = Math.round(((mockOriginalPrice - product.price) / mockOriginalPrice) * 100);

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans pb-20">
      {/* Back Banner / Top Nav */}
      {isAdminView ? (
        <div className="bg-orange-500 text-white text-xs py-1.5 px-4 flex justify-between items-center z-50 relative">
          <Link 
            href="/dashboard/store/preview" 
            className="flex items-center gap-1 hover:underline font-medium"
          >
            <ArrowLeft size={14} /> Back to Storefront
          </Link>
          <span className="font-semibold">PREVIEW MODE</span>
        </div>
      ) : (
        <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
            <Link 
              href={`/store/${shopSlug}`} 
              className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium"
            >
              <ArrowLeft size={18} /> Back to Shop
            </Link>
            <div className="text-xl font-bold tracking-tight text-orange-500">
              {product.store?.name || "ShopMate"}
            </div>
            <div className="w-24 flex justify-end gap-4 text-slate-500 items-center">
              <Share2 size={20} className="cursor-pointer hover:text-orange-500" />
              {headerActions || <Heart size={20} className="cursor-pointer hover:text-orange-500" />}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-6 py-10">
        
        {/* Admin Header Section */}
        {isAdminView && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-3">{product.name}</h1>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-yellow-900 rounded-full inline-block"></span> Active
              </span>
              <span>{sku}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full inline-block"></span>
              <span>Added: {addedDate}</span>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* LEFT COLUMN: Product Image */}
          <div className="md:col-span-5">
            <div className="aspect-square bg-white rounded-3xl p-8 relative flex items-center justify-center border border-slate-100 shadow-sm">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-slate-400 font-semibold text-lg">NO IMAGE</div>
              )}
              
              <button className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-md text-slate-500 hover:text-slate-900 transition-colors border border-slate-100">
                <ZoomIn size={20} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Product Details & Actions */}
          <div className="md:col-span-7 flex flex-col">
            
            {/* Customer Header Section */}
            {!isAdminView && (
              <div className="mb-6 pb-6 border-b border-slate-200">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">{product.name}</h1>
                <div className="flex items-center gap-4 text-sm mb-4">
                  <div className="flex items-center text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-slate-600 font-medium">{rating} ({reviewCount})</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-slate-500">Brand: <span className="text-orange-500 cursor-pointer hover:underline">No Brand</span></span>
                </div>
                
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-orange-600">
                    ฿{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="text-slate-400 line-through text-lg">
                    ฿{mockOriginalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="text-orange-700 bg-orange-50 px-2 py-0.5 rounded text-sm font-bold border border-orange-200">
                    -{discountPercent}%
                  </span>
                </div>
              </div>
            )}

            {isAdminView ? (
              /* --- ADMIN VIEW METRICS --- */
              <div className="space-y-6">
                {/* PRICING DETAILS CARD */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h2 className="text-xs font-bold text-slate-500 tracking-wider mb-4 uppercase">Pricing Details</h2>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-4xl font-bold text-[#b75d1a]">
                      ฿{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-slate-400 line-through text-lg">
                      ฿{mockOriginalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="border-t border-slate-100 pt-5 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Cost Price</p>
                      <p className="text-lg font-bold text-slate-900">
                        ฿{costPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Margin</p>
                      <p className="text-lg font-bold text-[#0066cc]">
                        {marginPercent}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* CONSIGNOR AGREEMENT CARD */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h2 className="text-xs font-bold text-slate-500 tracking-wider mb-5 uppercase">Consignor Agreement</h2>
                  <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#cce4ff] text-[#0066cc] rounded-full flex items-center justify-center font-bold text-lg">
                      {product.consignor?.name ? product.consignor.name.substring(0, 2).toUpperCase() : "NA"}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{product.consignor?.name || "Unknown Consignor"}</p>
                      <Link href="#" className="text-sm text-[#0066cc] hover:underline">View Profile</Link>
                    </div>
                  </div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-500">Revenue Share</span>
                    <span className="font-bold text-slate-900">
                      {Math.round(consignorSharePercent)}% Consignor / {Math.round(storeSharePercent)}% Store
                    </span>
                  </div>
                  <div className="w-full h-2 flex rounded-full overflow-hidden mb-6">
                    <div className="bg-[#0066cc]" style={{ width: `${consignorSharePercent}%` }}></div>
                    <div className="bg-slate-200" style={{ width: `${storeSharePercent}%` }}></div>
                  </div>
                  <div className="border-t border-slate-100 pt-5 flex justify-between items-center">
                    <span className="text-sm text-slate-500">Estimated Payout</span>
                    <span className="text-lg font-bold text-slate-900">
                      ฿{costPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* --- CUSTOMER VIEW OPTIONS --- */
              <div className="flex-1 flex flex-col">
                <div className="space-y-6 mb-8">
                  {/* Delivery Options Mock */}
                  <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 items-start">
                    <span className="text-sm text-slate-500 mt-1">Delivery</span>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-sm text-slate-700">
                        <MapPin size={16} className="text-slate-400 mt-0.5" />
                        <div>
                          <span>Bangkok, 10110</span>
                          <span className="text-blue-600 ml-2 cursor-pointer hover:underline">CHANGE</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-slate-700">
                        <Truck size={16} className="text-slate-400 mt-0.5" />
                        <div>
                          <p className="font-semibold">Guaranteed by Tomorrow</p>
                          <p className="text-slate-500 mt-0.5">Standard, with shipping fee ฿29.00</p>
                          <p className="text-xs text-slate-400 mt-1">Enjoy free shipping promotion with minimum spend ฿999.00 from {product.store?.name || "ShopMate"}.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-2 items-center">
                    <span className="text-sm text-slate-500">Quantity</span>
                    <div className="flex items-center">
                      <button className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-l hover:bg-slate-50 transition-colors text-slate-600">-</button>
                      <input type="text" value="1" readOnly className="w-12 h-8 border-y border-slate-300 text-center text-sm focus:outline-none" />
                      <button className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-r hover:bg-slate-50 transition-colors text-slate-600">+</button>
                    </div>
                  </div>
                </div>

                {/* Customer Action Buttons */}
                <div className="mt-auto">
                  {customerActions ? customerActions : (
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link 
                        href={`/store/${shopSlug}/checkout/${product.id}`}
                        className="flex-1 bg-white border border-orange-500 text-orange-600 font-bold py-3.5 px-6 rounded-xl text-center hover:bg-orange-50 transition-colors"
                      >
                        Buy Now
                      </Link>
                      <button className="flex-1 bg-orange-500 text-white font-bold py-3.5 px-6 rounded-xl text-center hover:bg-orange-600 transition-colors shadow-sm hover:shadow">
                        Add to Cart
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
