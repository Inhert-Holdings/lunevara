"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Mail,
  Share2,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Rocket,
  MessageSquareText,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/feedback", label: "Feedback", icon: MessageSquareText },
  { href: "/admin/emails", label: "Emails", icon: Mail },
  { href: "/admin/social", label: "Social Media", icon: Share2 },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-[#0a0a0e] min-h-screen flex flex-col border-r border-white/[0.04]">
      <div className="px-5 py-5 border-b border-white/[0.04]">
        <Link href="/admin" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Rocket className="h-3.5 w-3.5 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white block leading-tight">Lunevara</span>
            <span className="text-[10px] text-zinc-600">Admin</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 py-3 px-3 space-y-0.5">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 text-[13px] rounded-lg transition-all",
                isActive
                  ? "bg-violet-500/10 text-violet-300 border border-violet-500/10"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03] border border-transparent"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-3 border-t border-white/[0.04]">
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-zinc-600 hover:text-zinc-400 rounded-lg transition-colors w-full"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
