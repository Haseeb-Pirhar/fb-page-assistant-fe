"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = ["", "chat", "research", "posts", "analytics", "leads"];

export function Sidebar() {
  const path = usePathname();
  return (
    <nav className="flex gap-2 overflow-x-auto border-b p-3 md:w-48 md:flex-col md:border-r md:border-b-0">
      {links.map((l) => {
        const href = l ? `/dashboard/${l}` : "/dashboard";
        return (
          <Link key={href} href={href} className={`rounded-lg px-3 py-2 capitalize ${path === href ? "bg-pink-600 text-white" : ""}`}>
            {l || "overview"}
          </Link>
        );
      })}
    </nav>
  );
}
