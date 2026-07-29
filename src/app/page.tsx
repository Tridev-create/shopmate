// src/app/page.tsx
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();

  // 1. ถ้าผู้ใช้เข้าสู่ระบบไว้แล้ว ให้พาไปที่ Dashboard ตาม Role ของบัญชีนั้นๆ ทันที
  if (session?.user) {
    const role = (session.user as any).role;
    if (role === "STORE") redirect("/dashboard/store");
    if (role === "CONSIGNOR") redirect("/dashboard/consignor");
    if (role === "CUSTOMER") redirect("/dashboard/customer");
    if (role === "ADMIN") redirect("/dashboard/admin");
  }

  // 2. ถ้ายังไม่ได้เข้าสู่ระบบ ให้ส่งไปหน้า Login ทันที
  redirect("/login");
}
