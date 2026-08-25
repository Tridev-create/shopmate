"use client";

import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { toggleWishlist } from "@/actions/wishlist.actions";

export default function AddToWishlistClient({
  productId,
  initialIsWishlisted,
}: {
  productId: string;
  initialIsWishlisted: boolean;
}) {
  const [isWishlisted, setIsWishlisted] = useState(initialIsWishlisted);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    // Optimistic UI update
    setIsWishlisted(!isWishlisted);

    startTransition(async () => {
      const res = await toggleWishlist(productId);
      if (!res.success) {
        // Revert on failure
        setIsWishlisted(isWishlisted);
      } else {
        // Ensure state matches server response
        setIsWishlisted(res.added ?? false);
      }
    });
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className={`flex items-center justify-center gap-2 px-6 py-3 border font-medium rounded-sm transition-colors sm:w-auto w-full disabled:opacity-50 ${
        isWishlisted 
          ? "bg-[#ff0055]/10 border-[#ff0055]/30 text-[#ff0055]" 
          : "bg-[#333] hover:bg-[#444] border-[#555] text-white"
      }`}
    >
      <Heart size={20} className={isWishlisted ? "fill-[#ff0055] text-[#ff0055]" : "text-[#ff0055]"} />
      <span>{isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}</span>
    </button>
  );
}
