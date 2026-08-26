"use server";

import { auth } from "@/auth";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { randomUUID } from "crypto";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { redirect } from "next/navigation";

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

// สร้างสินค้าใหม่ (Add Product Form)
export async function createProduct(formData: FormData) {
  // ดึง Store แรกของระบบสำหรับโหมด Demo
  const store = await prisma.store.findFirst();
  if (!store) throw new Error("Store not found");

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const consignorId = formData.get("consignorId") as string;
  const commissionRate = parseFloat(formData.get("commissionRate") as string);
  const commissionType = formData.get("commissionType") as "PERCENTAGE" | "FIXED_AMOUNT";
  
  const image = formData.get("image") as File;
  let imageUrl = null;

  if (image && image.size > 0) {
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // สร้างโฟลเดอร์ถ้ายังไม่มี
    const uploadDir = join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    
    // เซฟไฟล์
    const fileName = `${randomUUID()}-${image.name}`;
    const filePath = join(uploadDir, fileName);
    await writeFile(filePath, buffer);
    
    imageUrl = `/uploads/${fileName}`;
  }

  // คำนวณส่วนแบ่ง
  let storeProfit = 0;
  let consignorAmount = 0;
  
  if (commissionType === "PERCENTAGE") {
    storeProfit = (price * commissionRate) / 100;
  } else {
    storeProfit = commissionRate;
  }
  
  consignorAmount = price - storeProfit;
  
  // ป้องกันยอดติดลบ
  if (consignorAmount < 0) consignorAmount = 0;

  await prisma.product.create({
    data: {
      storeId: store.id,
      consignorId,
      name,
      description,
      price,
      commissionType,
      commissionRate,
      storeProfit,
      consignorAmount,
      imageUrl,
      status: "AVAILABLE",
    },
  });

  revalidatePath("/dashboard/store");
  redirect("/dashboard/store");
}

// ลบสินค้า
export async function deleteProduct(productId: string) {
  await prisma.product.delete({
    where: { id: productId },
  });
  revalidatePath("/dashboard/store");
  revalidatePath("/dashboard/consignor");
  revalidatePath("/dashboard/store/preview");
}

// อัปเดตข้อมูลสินค้า (Edit Product)
export async function updateProductDetails(productId: string, data: { name: string, price: number }) {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new Error("Product not found");

  let storeProfit = 0;
  let consignorAmount = 0;
  
  if (product.commissionType === "PERCENTAGE") {
    storeProfit = (data.price * product.commissionRate) / 100;
  } else {
    storeProfit = product.commissionRate;
  }
  
  consignorAmount = data.price - storeProfit;
  if (consignorAmount < 0) consignorAmount = 0;

  await prisma.product.update({
    where: { id: productId },
    data: {
      name: data.name,
      price: data.price,
      storeProfit,
      consignorAmount,
    },
  });

  revalidatePath("/dashboard/store");
  revalidatePath("/dashboard/store/preview");
}

// Checkout ตะกร้าสินค้า
export async function checkoutCart(productIds: string[]) {
  const session = await auth();
  let customerId = session?.user?.id;

  if (productIds.length > 0) {
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
    if (products.length > 0) {
      
      // If no customerId (guest or testing), fallback to the first user in DB to prevent failure
      if (!customerId) {
        const fallbackUser = await prisma.user.findFirst();
        customerId = fallbackUser?.id;
      }
      
      if (customerId) {
        await prisma.order.create({
          data: {
            storeId: products[0].storeId,
            customerId: customerId,
            totalAmount: products.reduce((acc, p) => acc + p.price, 0),
            status: "PENDING",
            products: { connect: productIds.map((id) => ({ id })) },
          },
        });
      }
    }
  }

  // เปลี่ยนสถานะสินค้าที่สั่งซื้อเป็น SOLD
  await prisma.product.updateMany({
    where: { id: { in: productIds } },
    data: { status: "SOLD" },
  });

  // Revalidate หน้าต่างๆ ที่เกี่ยวข้อง
  revalidatePath("/dashboard/store");
  revalidatePath("/dashboard/store/preview");
  revalidatePath("/dashboard/customer");
}

