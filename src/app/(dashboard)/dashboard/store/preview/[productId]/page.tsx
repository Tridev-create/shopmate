import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ZoomIn } from "lucide-react";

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

  // Calculate pricing metrics for the merchant view
  const costPrice = product.consignorAmount; 
  const marginValue = product.storeProfit;
  const marginPercent = product.price > 0 ? ((marginValue / product.price) * 100).toFixed(1) : "0.0";
  const mockOriginalPrice = product.price * 1.25;

  // Format dates
  const addedDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(product.createdAt);
  const sku = `SKU: ${product.id.substring(product.id.length - 10).toUpperCase()}`;

  // Consignor Share calculations based on commission Rate
  const storeSharePercent = product.commissionType === "PERCENTAGE" ? product.commissionRate : ((product.commissionRate / product.price) * 100);
  const consignorSharePercent = 100 - storeSharePercent;

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans pb-20">
      {/* Back to Dashboard Banner */}
      <div className="bg-orange-500 text-white text-xs py-1.5 px-4 flex justify-between items-center z-50 relative">
        <Link 
          href="/dashboard/store/preview" 
          className="flex items-center gap-1 hover:underline font-medium"
        >
          <ArrowLeft size={14} /> Back to Storefront
        </Link>
        <span className="font-semibold">PREVIEW MODE</span>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 py-10">
        
        {/* Header Section */}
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* LEFT COLUMN: Product Image */}
          <div>
            <div className="aspect-square bg-[#f1f3f5] rounded-3xl p-8 relative flex items-center justify-center">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-md"
                />
              ) : (
                <div className="text-slate-400 font-semibold text-lg">NO IMAGE</div>
              )}
              
              <button className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-sm text-slate-500 hover:text-slate-900 transition-colors">
                <ZoomIn size={20} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Metric Cards */}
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
              
              {/* Progress Bar visual for split */}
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
        </div>
      </div>
    </div>
  );
}
