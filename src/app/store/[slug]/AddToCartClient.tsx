"use client";

import { useState } from "react";
import { Minus, Plus, Share2, Heart } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProductData {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
}

export default function AddToCartClient({ 
  product, 
  slug 
}: { 
  product: ProductData; 
  slug: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(q => q - 1);
  };

  const handleIncrease = () => {
    setQuantity(q => q + 1);
  };

  const addToCart = (redirect: boolean = false) => {
    const storageKey = `shopmate-cart-${slug}`;
    try {
      const existingCart = JSON.parse(localStorage.getItem(storageKey) || "[]");
      
      const existingItemIndex = existingCart.findIndex((item: any) => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        existingCart[existingItemIndex].quantity += quantity;
      } else {
        existingCart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity: quantity
        });
      }
      
      localStorage.setItem(storageKey, JSON.stringify(existingCart));
      
      // Dispatch event for CartIcon to update
      window.dispatchEvent(new Event("cartUpdated"));
      
      if (redirect) {
        router.push(`/store/${slug}/cart`);
      } else {
        // Show success toast
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (e) {
      console.error("Failed to add to cart", e);
    }
  };

  return (
    <>
      {/* Quantity */}
      <div className="flex flex-col md:flex-row pb-6 gap-4 items-center">
        <div className="w-24 text-sm text-[#888]">Quantity:</div>
        <div className="flex items-center bg-[#1a1a1a] border border-[#444] rounded-sm">
          <button 
            onClick={handleDecrease}
            className="w-8 h-8 flex items-center justify-center text-[#888] hover:bg-[#333] transition-colors"
          >
            <Minus size={14} />
          </button>
          <div className="w-12 h-8 flex items-center justify-center text-white text-sm border-x border-[#444]">
            {quantity}
          </div>
          <button 
            onClick={handleIncrease}
            className="w-8 h-8 flex items-center justify-center text-[#888] hover:bg-[#333] transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 mt-auto pt-4 relative">
        <button 
          onClick={() => addToCart(true)}
          className="flex-1 py-3.5 border-2 border-[#ff0055] text-[#ff0055] font-semibold text-lg rounded-sm hover:bg-[#ff0055]/10 transition-colors"
        >
          Buy Now
        </button>
        <button 
          onClick={() => addToCart(false)}
          className="flex-1 py-3.5 bg-gradient-to-r from-[#ff0055] to-[#ff0088] text-white font-semibold text-lg rounded-sm shadow-lg shadow-[#ff0055]/20 hover:opacity-90 transition-opacity"
        >
          Add to Cart
        </button>

        {/* Share / Like (Mock) */}
        <div className="flex gap-4 ml-4">
          <div className="flex flex-col items-center gap-1 cursor-pointer text-[#888] hover:text-[#0099ff] transition-colors">
            <Share2 size={20} />
            <span className="text-[10px]">Share</span>
          </div>
          <div className="flex flex-col items-center gap-1 cursor-pointer text-[#888] hover:text-[#ff0055] transition-colors">
            <Heart size={20} />
            <span className="text-[10px]">Like</span>
          </div>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-[#333] text-white px-4 py-2 rounded-md shadow-lg text-sm whitespace-nowrap animate-fade-in-up">
            Added to cart successfully! ✔️
          </div>
        )}
      </div>
    </>
  );
}
