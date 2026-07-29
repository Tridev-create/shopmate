"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteProduct } from "@/actions/store.actions";

export default function DeleteProductButton({ productId }: { productId: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the product detail page
    e.stopPropagation();

    if (window.confirm("Are you sure you want to delete this product?")) {
      setIsDeleting(true);
      try {
        await deleteProduct(productId);
      } catch (error) {
        console.error("Failed to delete product", error);
        setIsDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-md disabled:opacity-50"
      title="Delete Product"
    >
      <Trash2 size={16} />
    </button>
  );
}
