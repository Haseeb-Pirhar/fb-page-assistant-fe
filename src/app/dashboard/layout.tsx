"use client";
import { MotionConfig } from "framer-motion";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/component/dashboard/Sidebar";
import { getToken } from "@/lib/auth";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const ok = useSyncExternalStore(
    () => () => {},
    () => Boolean(getToken()),
    () => false,
  );
  useEffect(() => {
    if (!getToken()) router.replace("/login");
  }, [router]);
  if (!ok) return null;
  return (
    <MotionConfig reducedMotion="user">
      <div className="petals min-h-screen md:flex">
        <Sidebar />
        <main className="mx-auto w-full max-w-4xl p-5 md:p-10">{children}</main>
      </div>
    </MotionConfig>
  );
}