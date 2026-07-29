"use client";

import { ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  quantity: number;
  storeSlug?: string;
}

export default function GlobalCartIcon() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadCarts = () => {
      let allItems: CartItem[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("shopmate-cart-")) {
          const storeSlug = key.replace("shopmate-cart-", "");
          try {
            const cart = JSON.parse(localStorage.getItem(key) || "[]");
            const itemsWithStore = cart.map((item: any) => ({ ...item, storeSlug }));
            allItems = [...allItems, ...itemsWithStore];
          } catch (e) {
            // ignore
          }
        }
      }
      setItems(allItems);
    };

    loadCarts();

    window.addEventListener("cartUpdated", loadCarts);
    return () => window.removeEventListener("cartUpdated", loadCarts);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center p-2 text-slate-600 hover:text-indigo-600 bg-white border border-slate-200 rounded-full shadow-sm hover:shadow transition-all"
      >
        <ShoppingCart size={20} />
        {totalQuantity > 0 && (
          <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
            {totalQuantity > 99 ? "99+" : totalQuantity}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-semibold text-slate-800">Your Carts</h3>
            <span className="text-xs font-medium text-slate-500">{totalQuantity} items total</span>
          </div>
          
          <div className="max-h-80 overflow-y-auto">
            {items.length === 0 ? (
              <div className="p-8 text-center text-slate-400 flex flex-col items-center">
                <ShoppingCart size={32} className="mb-2 opacity-20" />
                <p className="text-sm">Your cart is empty</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {items.map((item, idx) => (
                  <Link 
                    href={`/store/${item.storeSlug}/cart`} 
                    key={`${item.id}-${idx}`}
                    className="p-4 flex gap-3 hover:bg-slate-50 transition-colors group block"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[10px] text-slate-400">IMG</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{item.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Store: {item.storeSlug}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs font-semibold text-slate-700">฿{item.price.toLocaleString()}</span>
                        <span className="text-xs font-medium text-slate-500">x{item.quantity}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
