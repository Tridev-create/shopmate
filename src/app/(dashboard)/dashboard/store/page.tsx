import { prisma } from "@/lib/prisma";
import { markProductAsSettled } from "@/actions/store.actions";

export default async function StoreDashboard() {
  // สมมติดึงร้านค้าของ User ที่ Login อยู่ปัจจุบัน
  const store = await prisma.store.findFirst({
    include: {
      products: {
        include: { consignor: true },
        orderBy: { id: "desc" },
      },
    },
  });

  if (!store) return <div className="p-8 text-center">ไม่พบข้อมูลร้านค้าของคุณ</div>;

  const soldProducts = store.products.filter((p) => p.status === "SOLD" || p.status === "SETTLED");
  const totalRevenue = soldProducts.reduce((acc, p) => acc + p.price, 0);
  const totalStoreProfit = soldProducts.reduce((acc, p) => acc + p.storeShare, 0);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">แดชบอร์ดร้านค้า: {store.name} (FR-13)</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">ยอดขายรวมทั้งหมด (FR-07)</p>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">฿{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">กำไรส่วนแบ่งของร้าน (Net Profit)</p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">฿{totalStoreProfit.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">สินค้าขายแล้ว (รอจ่ายคืนผู้ฝาก)</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">
            {store.products.filter((p) => p.status === "SOLD").length} ชิ้น
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b font-semibold">รายการสินค้าฝากขายและสถานะการแบ่งเงิน (FR-11, FR-17)</div>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4">สินค้า</th>
              <th className="p-4">ผู้ฝากขาย</th>
              <th className="p-4">ราคาขาย</th>
              <th className="p-4">ส่วนแบ่งร้าน ({store.defaultCommission}%)</th>
              <th className="p-4">ส่วนแบ่งผู้ฝาก</th>
              <th className="p-4">สถานะ</th>
              <th className="p-4 text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {store.products.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-gray-600">{item.consignor?.name || "ไม่ระบุ"}</td>
                <td className="p-4">฿{item.price.toLocaleString()}</td>
                <td className="p-4 text-emerald-600 font-medium">+฿{item.storeShare.toLocaleString()}</td>
                <td className="p-4 text-blue-600 font-medium">฿{item.consignorShare.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    item.status === "AVAILABLE" ? "bg-green-100 text-green-800" :
                    item.status === "SOLD" ? "bg-amber-100 text-amber-800" :
                    item.status === "SETTLED" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {item.status === "SOLD" && (
                    <form action={markProductAsSettled.bind(null, item.id)}>
                      <button type="submit" className="bg-black text-white px-3 py-1 rounded text-xs hover:bg-gray-800">
                        โอนคืนแล้ว (FR-17)
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
