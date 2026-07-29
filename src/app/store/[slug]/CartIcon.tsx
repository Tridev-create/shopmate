"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartIcon({ slug }: { slug: string }) {
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    // Read initial cart
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem(`shopmate-cart-${slug}`) || "[]");
        const count = cart.reduce((total: number, item: any) => total + item.quantity, 0);
        setItemCount(count);
      } catch (error) {
        setItemCount(0);
      }
    };

    updateCartCount();

    // Listen for custom event from AddToCartClient
    window.addEventListener("cartUpdated", updateCartCount);
    
    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, [slug]);

  return (
    <Link 
      href={`/store/${slug}/cart`}
      className="relative flex items-center justify-center p-2 text-slate-300 hover:text-white transition-colors"
    >
      <ShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );
}
