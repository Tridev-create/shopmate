"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { randomUUID } from "crypto";

// FR-06: สร้างลิงก์รับฝากสำหรับผู้ฝากขาย
export async function generateInviteLink(storeId: string, customCommission?: number) {
  const token = randomUUID();
  // เก็บ Token ไว้ในระบบเพื่อรอผู้ฝากมารับสิทธิ์
  return `http://localhost:3000/api/join-store?token=${token}&storeId=${storeId}&comm=${customCommission || ""}`;
}

// FR-08: ผู้ฝากขายกดยอมรับการเข้าร่วมร้านผ่าน Token
export async function joinStoreWithToken(consignorId: string, storeId: string, token: string, customCommission?: number) {
  await prisma.storeConsignor.upsert({
    where: { storeId_consignorId: { storeId, consignorId } },
    update: { inviteToken: token, customCommission: customCommission || null },
    create: {
      storeId,
      consignorId,
      inviteToken: token,
      customCommission: customCommission || null,
    },
  });
  revalidatePath("/dashboard/consignor");
}

// FR-17: ร้านค้าบันทึกว่าโอนเงินส่วนแบ่งคืนให้ผู้ฝากขายแล้ว
export async function markProductAsSettled(productId: string) {
  await prisma.product.update({
    where: { id: productId },
    data: { status: "SETTLED" },
  });
  revalidatePath("/dashboard/store");
}
