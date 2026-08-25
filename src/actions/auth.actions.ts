// src/actions/auth.actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

// Register
export async function registerAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;
  const role = formData.get("role") as Role;

  if (!email || !password || !name || !role) {
    return { error: "กรุณากรอกข้อมูลให้ครบถ้วน" };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "อีเมลนี้ถูกใช้งานแล้ว" };
  }

  // enc
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user
  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name, role },
  });

  // role = store; crete store
  if (role === "STORE") {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const slug = `${email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "-")}-${randomSuffix}`;
    
    await prisma.store.create({
      data: {
        name: `ร้านค้าของ ${name}`,
        slug: slug,
        ownerId: user.id,
      },
    });
  }

  return { success: true };
}

// Login
export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // check role
  const user = await prisma.user.findUnique({ where: { email } });
  let redirectTo = "/";

  if (user) {
    if (user.role === "STORE") redirectTo = "/dashboard/store";
    else if (user.role === "CONSIGNOR") redirectTo = "/dashboard/consignor";
    else if (user.role === "CUSTOMER") redirectTo = "/dashboard/customer";
    else if (user.role === "ADMIN") redirectTo = "/dashboard/admin";
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
    }

    throw error;
  }
}
// Google Login
export async function googleSignInAction(role?: Role) {
  try {
    // กำหนดปลายทางหลัง Login สำเร็จ (หากมีระบบเลือกรุ่น/ Role ตอนสมัคร สามารถส่ง callback ไปประมวลผลได้)
    const redirectTo = role ? `/dashboard?selectedRole=${role}` : "/dashboard";

    await signIn("google", {
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "เกิดข้อผิดพลาดในการเชื่อมต่อกับ Google" };
    }

    // ต้อง re-throw error เสมอเพื่อให้ Next.js จัดการ Navigation Redirect 
    throw error;
  }
}