import { prisma } from "@/lib/prisma";

export default async function ConsignorDashboard() {
  // สมมติดึงข้อมูลของ Consignor ที่ Login อยู่
  const consignments = await prisma.product.findMany({
    include: { store: true },
    orderBy: { id: "desc" },
  });

  const totalEarned = consignments
    .filter((p) => p.status === "SETTLED")
    .reduce((acc, p) => acc + p.consignorShare, 0);

  const pendingPayout = consignments
    .filter((p) => p.status === "SOLD")
    .reduce((acc, p) => acc + p.consignorShare, 0);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">แดชบอร์ดผู้ฝากขาย (FR-14)</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">จำนวนสินค้าที่ฝากทั้งหมด</p>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">{consignments.length} ชิ้น</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">รายได้รอร้านโอนคืน (ขายแล้ว)</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">฿{pendingPayout.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">รายได้ที่ได้รับแล้ว (Settled)</p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">฿{totalEarned.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b font-semibold">สถานะสินค้าและส่วนแบ่ง (FR-09)</div>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4">สินค้า</th>
              <th className="p-4">ร้านค้าที่ฝาก</th>
              <th className="p-4">ราคาตั้งขาย</th>
              <th className="p-4">หักค่าคอมฯ (%)</th>
              <th className="p-4">ส่วนแบ่งที่คุณได้รับ</th>
              <th className="p-4">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {consignments.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-gray-600">{item.store.name}</td>
                <td className="p-4">฿{item.price.toLocaleString()}</td>
                <td className="p-4 text-red-500">-{item.commissionRate}%</td>
                <td className="p-4 font-bold text-emerald-600">฿{item.consignorShare.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    item.status === "AVAILABLE" ? "bg-green-100 text-green-800" :
                    item.status === "SOLD" ? "bg-amber-100 text-amber-800" :
                    item.status === "SETTLED" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                  }`}>
                    {item.status === "SETTLED" ? "รับเงินแล้ว" : item.status === "SOLD" ? "รอร้านโอนคืน" : "กำลังวางขาย"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
