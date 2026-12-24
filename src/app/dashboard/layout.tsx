"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/component/dashboard/Sidebar";
import { getToken } from "@/lib/auth";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (getToken()) setOk(true);
    else router.replace("/login");
  }, [router]);
  if (!ok) return null;
  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <main className="mx-auto w-full max-w-3xl p-4">{children}</main>
    </div>
  );
}
