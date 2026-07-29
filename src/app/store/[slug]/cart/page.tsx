"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Minus, Plus } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import CartIcon from "../CartIcon";
import { checkoutCart } from "@/actions/store.actions";

interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  quantity: number;
}

export default function CartPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    loadCart();
  }, [slug]);

  const loadCart = () => {
    try {
      const items = JSON.parse(localStorage.getItem(`shopmate-cart-${slug}`) || "[]");
      setCartItems(items);
    } catch (e) {
      setCartItems([]);
    }
    setIsLoaded(true);
  };

  const saveCart = (newItems: CartItem[]) => {
    localStorage.setItem(`shopmate-cart-${slug}`, JSON.stringify(newItems));
    setCartItems(newItems);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    const newItems = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    saveCart(newItems);
  };

  const removeItem = (id: string) => {
    const newItems = cartItems.filter(item => item.id !== id);
    saveCart(newItems);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    setIsCheckingOut(true);
    try {
      const productIds = cartItems.map(item => item.id);
      
      // Update DB to mark products as SOLD
      await checkoutCart(productIds);
      
      // Clear Cart
      saveCart([]);
      
      alert("✅ Payment successful! Products have been ordered.");
      router.push(`/store/${slug}`);
    } catch (e) {
      console.error("Checkout failed", e);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (!isLoaded) return <div className="min-h-screen bg-[#191919]"></div>;

  return (
    <div className="min-h-screen bg-[#191919] text-white">
      {/* Header */}
      <div className="bg-[#121212] border-b border-[#333] sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link 
            href={`/store/${slug}`}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            Shopping Cart
          </div>
          <div className="w-24 flex justify-end">
            <CartIcon slug={slug} />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {cartItems.length === 0 ? (
          <div className="bg-[#222] border border-[#333] rounded-sm p-12 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-[#333] rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">🛒</span>
            </div>
            <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-slate-400 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              href={`/store/${slug}`}
              className="px-6 py-3 bg-[#ff0055] text-white font-medium rounded-sm hover:bg-[#d40047] transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-[#222] border border-[#333] rounded-sm p-4 flex gap-4">
                  <div className="w-24 h-24 bg-white rounded-sm p-2 flex-shrink-0">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center text-xs text-slate-400">NO IMG</div>
                    )}
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-sm md:text-base font-medium line-clamp-2 text-[#e0e0e0]">{item.name}</h3>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-slate-500 hover:text-red-500 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-end mt-4">
                      <div className="text-[#f50057] font-semibold">
                        ฿{item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      
                      <div className="flex items-center bg-[#1a1a1a] border border-[#444] rounded-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#888] hover:bg-[#333] transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <div className="w-10 h-8 flex items-center justify-center text-white text-sm border-x border-[#444]">
                          {item.quantity}
                        </div>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#888] hover:bg-[#333] transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="md:col-span-1">
              <div className="bg-[#222] border border-[#333] rounded-sm p-6 sticky top-24">
                <h3 className="text-lg font-medium mb-4 pb-4 border-b border-[#333]">Order Summary</h3>
                
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>฿{totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Shipping Fee</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-6 pt-4 border-t border-[#333]">
                  <span className="font-medium text-lg">Total</span>
                  <span className="text-[#f50057] text-xl font-bold">
                    ฿{totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-3 bg-gradient-to-r from-[#ff0055] to-[#ff0088] text-white font-semibold rounded-sm shadow-lg shadow-[#ff0055]/20 hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
