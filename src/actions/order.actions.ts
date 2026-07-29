"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// สร้างคำสั่งซื้อจากลูกค้า
export async function createOrder(storeId: string, customerId: string, productIds: string[]) {
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, status: "AVAILABLE" },
  });

  if (products.length === 0) throw new Error("สินค้าถูกขายไปแล้ว หรือไม่มีในระบบ");

  const totalAmount = products.reduce((sum: number, p) => sum + p.price, 0);

  const order = await prisma.order.create({
    data: {
      storeId,
      customerId,
      totalAmount,
      status: "PENDING",
      products: { connect: productIds.map((id) => ({ id })) },
    },
  });

  // จองสินค้าชั่วคราว
  await prisma.product.updateMany({
    where: { id: { in: productIds } },
    data: { status: "PENDING", orderId: order.id },
  });

  return order.id;
}

// FR-15 & FR-16: อัปโหลดสลิปและตรวจสอบกับระบบภายนอก (SlipOK)
export async function submitAndVerifySlip(orderId: string, slipUrl: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { products: true },
  });

  if (!order) throw new Error("ไม่พบข้อมูลคำสั่งซื้อ");

  // จำลองการเรียก API ตรวจสอบสลิปภายนอก (SlipOK)
  // ในการใช้งานจริงให้เปลี่ยนเป็นการเรียก fetch ไปยัง API ของผู้ให้บริการ
  const isSlipValid = true; // สมมติว่ายอดเงินถูกต้องตรงกับ order.totalAmount

  if (isSlipValid) {
    await prisma.$transaction([
      prisma.order.update({
        where: { id: orderId },
        data: { slipUrl, slipVerified: true, status: "VERIFIED_PAID" },
      }),
      // FR-11: เปลี่ยนสถานะสินค้าเป็น SOLD เมื่อตรวจสอบสลิปผ่าน
      prisma.product.updateMany({
        where: { orderId: order.id },
        data: { status: "SOLD" },
      }),
    ]);
  } else {
    await prisma.order.update({
      where: { id: orderId },
      data: { slipUrl, slipVerified: false, status: "REJECTED" },
    });
    throw new Error("สลิปไม่ถูกต้อง หรือยอดเงินไม่ตรงกับค่าสินค้า");
  }

  revalidatePath(`/checkout/${orderId}`);
  return isSlipValid;
}
