"use client";
import { motion } from "framer-motion";
import { BarChart3, LayoutDashboard, Lightbulb, MessageCircle, PenSquare, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/dashboard/chat", "Chat", MessageCircle],
  ["/dashboard/research", "Research", Lightbulb],
  ["/dashboard/posts", "Posts", PenSquare],
  ["/dashboard/analytics", "Analytics", BarChart3],
  ["/dashboard/leads", "Leads", Users],
] as const;

export function Sidebar() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto bg-plum p-3 text-blush md:sticky md:top-0 md:h-screen md:w-56 md:flex-col md:p-5">
      <p className="mb-6 hidden font-display text-2xl text-white md:block">Beauty and Care</p>
      {links.map(([href, label, Icon]) => (
        <Link key={href} href={href} className="relative flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5">
          {path === href && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-rose" />}
          <Icon size={18} className="relative" />
          <span className="relative">{label}</span>
        </Link>
      ))}
    </nav>
  );
}