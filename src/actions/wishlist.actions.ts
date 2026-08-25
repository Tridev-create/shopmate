"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function toggleWishlist(productId: string) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    // Check if the item is already in the wishlist
    const existingItem = await prisma.wishlistItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });

    if (existingItem) {
      // Remove it
      await prisma.wishlistItem.delete({
        where: { id: existingItem.id },
      });
      revalidatePath("/dashboard/customer");
      return { success: true, added: false };
    } else {
      // Add it
      await prisma.wishlistItem.create({
        data: {
          userId,
          productId,
        },
      });
      revalidatePath("/dashboard/customer");
      return { success: true, added: true };
    }
  } catch (error) {
    console.error("Failed to toggle wishlist", error);
    return { success: false, error: "Something went wrong" };
  }
}
