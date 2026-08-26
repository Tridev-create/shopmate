import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { Suspense } from "react";

interface StorefrontProps {
  params: Promise<{ shopSlug: string }>;
  searchParams: Promise<{ q?: string }>;
}

export default async function StorefrontPage({ params, searchParams }: StorefrontProps) {
  const { shopSlug } = await params;
  const { q: query } = await searchParams;

  const store = await prisma.store.findUnique({
    where: { slug: shopSlug },
    include: {
      products: {
        where: { status: "AVAILABLE" },
        ...(query
            ? {
                name: {
                  contains: query,
                  mode: "insensitive", // ค้นหาแบบไม่สนตัวอักษรเล็ก-ใหญ่
                },
              }
            : {}),
      },
    },
  });

  if (!store) notFound();

  return (
    
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="bg-white rounded-2xl shadow-sm p-8 mb-8 text-center border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900">{store.name}</h1>
          {store.description && <p className="mt-2 text-gray-600">{store.description}</p>}
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {store.products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col justify-between">
              <div className="p-5">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-medium">
                  {product.images[0] ? <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded-lg" /> : "No Image"}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
              </div>
              <div className="p-5 pt-0 flex items-center justify-between border-t border-gray-50 mt-4">
                <span className="text-xl font-bold text-emerald-600">฿{product.price.toLocaleString()}</span>
                <Link
                  href={`/${store.slug}/checkout/${product.id}`}
                  className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                >
                  ซื้อสินค้า
                </Link>
              </div>
            </div>
          ))}
          {store.products.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border">
              ขณะนี้ไม่มีสินค้าพร้อมขายในร้าน
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
