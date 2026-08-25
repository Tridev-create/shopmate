// src/app/dashboard/page.tsx
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardHubPage() {
  const session = await auth();

  // 1. ถ้ายังไม่ได้ล็อกอิน ให้ไปหน้า /login
  if (!session?.user) {
    redirect("/login");
  }

  // 2. ดึง Role จาก session
  const role = session.user.role;

  // 3. กระจายผู้ใช้ไปยัง Route ตาม Role
  switch (role) {
    case "STORE":
      redirect("/dashboard/store");
    case "CONSIGNOR":
      redirect("/dashboard/consignor");
    case "CUSTOMER":
      redirect("/dashboard/customer");
    case "ADMIN":
      redirect("/dashboard/admin");
    default:
      redirect("/dashboard/customer");
  }
}