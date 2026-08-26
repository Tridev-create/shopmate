"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkoutCart } from "@/actions/store.actions";

interface ProductData {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
}

export default function AddToCartClient({ 
  product, 
  storeSlug 
}: { 
  product: ProductData; 
  storeSlug: string;
}) {
  const [showToast, setShowToast] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const router = useRouter();

  const addToCart = () => {
    const storageKey = `shopmate-cart-${storeSlug}`;
    try {
      const existingCart = JSON.parse(localStorage.getItem(storageKey) || "[]");
      
      const existingItemIndex = existingCart.findIndex((item: any) => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        existingCart[existingItemIndex].quantity += 1; // Always add 1 for simplicity here
      } else {
        existingCart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity: 1
        });
      }
      
      localStorage.setItem(storageKey, JSON.stringify(existingCart));
      
      // Dispatch event for CartIcon to update
      window.dispatchEvent(new Event("cartUpdated"));
      
      // Show success toast
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (e) {
      console.error("Failed to add to cart", e);
    }
  };

  const buyNow = async () => {
    setIsBuying(true);
    try {
      // Execute the checkout server action for this single product
      await checkoutCart([product.id]);
      alert("✅ Purchase successful! The order has been saved to the database.");
      router.push(`/dashboard/store`); // Or to the customer dashboard if they are a customer
    } catch (e) {
      console.error("Buy now failed", e);
      alert("Purchase failed. Please try again or log in.");
    } finally {
      setIsBuying(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={buyNow}
          disabled={isBuying}
          className="flex-1 bg-white border border-orange-500 text-orange-600 font-bold py-3.5 px-6 rounded-xl text-center hover:bg-orange-50 transition-colors disabled:opacity-50"
        >
          {isBuying ? "Processing..." : "Buy Now"}
        </button>
        <button 
          onClick={addToCart}
          className="flex-1 bg-orange-500 text-white font-bold py-3.5 px-6 rounded-xl text-center hover:bg-orange-600 transition-colors shadow-sm hover:shadow"
        >
          Add to Cart
        </button>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap animate-fade-in-up z-50">
          Added to cart successfully! ✔️
        </div>
      )}
    </div>
  );
}
