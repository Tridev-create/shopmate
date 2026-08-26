import Link from "next/link";
import { ArrowLeft, Search, ShoppingCart, User, ShoppingBag } from "lucide-react";
import DeleteProductButton from "@/app/(dashboard)/dashboard/store/preview/DeleteProductButton";

interface StorefrontViewProps {
  store: any;
  products: any[];
  shopSlug: string;
  isAdminView?: boolean;
  headerActions?: React.ReactNode;
}

export default function StorefrontView({ store, products, shopSlug, isAdminView = false, headerActions }: StorefrontViewProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans">
      
      {/* Back to Dashboard Banner */}
      {isAdminView && (
        <div className="bg-orange-500 text-white text-xs py-1.5 px-4 flex justify-between items-center z-50 relative">
          <Link 
            href="/dashboard/store" 
            className="flex items-center gap-1 hover:underline font-medium"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </Link>
          <span className="font-semibold">PREVIEW MODE</span>
        </div>
      )}

      {/* Mock Header (Matches Image 3) */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="text-xl font-bold flex items-center gap-2 text-orange-500">
              <ShoppingBag size={24} /> {store.name}
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
              <Link href="#" className="hover:text-slate-900">Home</Link>
              <Link href="#" className="text-orange-500 border-b-2 border-orange-500 py-5">Products</Link>
              <Link href="#" className="hover:text-slate-900">Categories</Link>
              <Link href="#" className="hover:text-slate-900">My Orders</Link>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
            {headerActions ? headerActions : (
              <>
                <ShoppingCart className="text-slate-600 cursor-pointer hover:text-orange-500 transition-colors" size={20} />
                <Link href="/dashboard/customer">
                  <User className="text-slate-600 cursor-pointer hover:text-orange-500 transition-colors" size={20} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col md:flex-row gap-10">
        
        {/* Left Sidebar (Filters) */}
        <aside className="w-full md:w-64 flex-shrink-0 hidden md:block space-y-8">
          <div>
            <h3 className="text-xs font-bold text-slate-900 tracking-wider mb-4 uppercase">Category</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-700">
                <input type="checkbox" className="accent-orange-500 w-4 h-4 rounded-sm" defaultChecked /> All Products
              </label>
              <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-600">
                <input type="checkbox" className="accent-orange-500 w-4 h-4 rounded-sm" /> Fresh Produce
              </label>
              <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-600">
                <input type="checkbox" className="accent-orange-500 w-4 h-4 rounded-sm" /> Dairy & Eggs
              </label>
              <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-600">
                <input type="checkbox" className="accent-orange-500 w-4 h-4 rounded-sm" /> Bakery
              </label>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-900 tracking-wider mb-4 uppercase">Price Range</h3>
            <div className="flex items-center gap-2">
              <input type="text" placeholder="Min" className="w-full border border-slate-200 rounded-md py-1.5 px-3 text-sm focus:outline-none focus:border-orange-500" />
              <span className="text-slate-400">-</span>
              <input type="text" placeholder="Max" className="w-full border border-slate-200 rounded-md py-1.5 px-3 text-sm focus:outline-none focus:border-orange-500" />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-900 tracking-wider mb-4 uppercase">Availability</h3>
            <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-700">
              <input type="checkbox" className="accent-orange-500 w-4 h-4 rounded-sm" defaultChecked /> In Stock
            </label>
          </div>
        </aside>

        {/* Main Content (Product Grid) */}
        <main className="flex-1">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">All Products</h1>
              <p className="text-slate-500">Discover our fresh, hand-picked selection.</p>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search for products..." 
                  className="pl-9 pr-4 py-2 border border-slate-200 bg-slate-50 rounded-full text-sm w-64 focus:outline-none focus:border-slate-300"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">Sort by:</span>
                <select className="border border-slate-200 rounded-md py-1.5 px-3 text-sm focus:outline-none focus:border-slate-300 bg-white">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => {
              // Mock Category
              const categories = ["Fresh Produce", "Dairy & Eggs", "Bakery", "Beverages", "Pantry"];
              const randomCategory = categories[product.id % categories.length] || categories[0];

              const productLink = isAdminView 
                ? `/dashboard/store/preview/${product.id}`
                : `/store/${shopSlug}/${product.id}`;

              return (
                <Link 
                  href={productLink}
                  key={product.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col group relative"
                >
                  {/* Store Manager: Delete Product Action */}
                  {isAdminView && (
                    <div className="absolute top-2 right-2 z-20">
                      <DeleteProductButton productId={product.id} />
                    </div>
                  )}

                  {/* Image Area */}
                  <div className="relative aspect-square bg-slate-50 p-4">
                    {product.imageUrl ? (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm font-medium">
                        NO IMAGE
                      </div>
                    )}
                    
                    {/* In Stock Badge */}
                    <div className="absolute top-4 left-4 bg-[#0066cc] text-white text-[11px] font-bold px-3 py-1 rounded-full z-10">
                      In Stock
                    </div>
                  </div>

                  {/* Info Area */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-1 mb-1 group-hover:text-orange-500 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">{randomCategory}</p>
                    
                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-orange-500 font-bold text-lg">
                          ฿{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-slate-400 text-xs">/ ea</span>
                      </div>
                      
                      <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition-colors shadow-sm">
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}

            {products.length === 0 && (
              <div className="col-span-full py-20 text-center text-slate-500 flex flex-col items-center">
                <ShoppingBag size={48} className="text-slate-300 mb-4" />
                <p className="text-lg font-medium text-slate-700">No products found</p>
                <p className="text-sm mt-1">
                  {isAdminView ? "Upload products from your dashboard to see them here." : "This store currently has no products available."}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
