"use client";

import { useState } from "react";
import { submitAndVerifySlip } from "@/actions/order.actions";

export default function CheckoutPage({ params }: { params: { shopSlug: string; productId: string } }) {
  const [slipUrl, setSlipUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; msg?: string } | null>(null);

  // ในการใช้งานจริง: ดึง orderId ที่สร้างจาก API หรือสร้าง order ใหม่เมื่อเข้าสู่หน้านี้
  const mockOrderId = "sample-order-id-from-db";

  const handleUploadAndVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await submitAndVerifySlip(mockOrderId, slipUrl);
      setStatus({ success: true, msg: "ตรวจสอบสลิปสำเร็จ! ระบบยืนยันคำสั่งซื้อแล้ว" });
    } catch (err: any) {
      setStatus({ success: false, msg: err.message || "การตรวจสอบสลิปล้มเหลว" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-2xl shadow-sm border">
      <h2 className="text-xl font-bold text-center mb-2">ชำระเงินผ่าน QR Payment</h2>
      <p className="text-sm text-gray-500 text-center mb-6">โอนเงินเข้าบัญชีร้านค้าโดยตรง</p>

      <div className="bg-gray-100 aspect-square rounded-xl flex items-center justify-center mb-6 border-2 border-dashed border-gray-300">
        <span className="text-gray-500 font-medium">[ รูป QR Code PromptPay ของร้านค้า ]</span>
      </div>

      <form onSubmit={handleUploadAndVerify} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ลิงก์รูปภาพสลิปโอนเงิน (FR-15)</label>
          <input
            type="url"
            required
            placeholder="https://example.com/slip.jpg"
            value={slipUrl}
            onChange={(e) => setSlipUrl(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg text-sm transition disabled:opacity-50"
        >
          {loading ? "กำลังตรวจสอบกับระบบธนาคาร..." : "แจ้งชำระเงินและตรวจสลิปทันที (FR-16)"}
        </button>
      </form>

      {status && (
        <div className={`mt-4 p-3 rounded-lg text-sm text-center ${status.success ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-red-50 text-red-800 border border-red-200"}`}>
          {status.msg}
        </div>
      )}
    </div>
  );
}
