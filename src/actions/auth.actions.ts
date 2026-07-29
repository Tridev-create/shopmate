// src/actions/auth.actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

// FR-01: สมัครสมาชิกและกำหนด Role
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
    return { error: "อีเมลนี้ถูกใช้งานแล้วในระบบ" };
  }

  // เข้ารหัสรหัสผ่าน
  const hashedPassword = await bcrypt.hash(password, 10);

  // สร้าง User ใหม่
  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name, role },
  });

  // ถ้าสมัครเป็นร้านค้า ให้สร้าง Profile ร้านค้าตั้งต้นไว้ให้ทันที (FR-04 Prep)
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

// FR-02 & FR-03: เข้าสู่ระบบและ Redirect ตามบทบาท
export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // ตรวจสอบสิทธิ์เพื่อเลือก Path ที่จะให้ Redirect ไป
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
    // ต้อง re-throw error นี้ออกไปเสมอ เพื่อให้ระบบ Redirect ของ Next.js ทำงานต่อได้
    throw error;
  }
}
