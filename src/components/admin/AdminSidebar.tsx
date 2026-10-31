"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Images,
  ShoppingBag,
  Contact,
  Inbox,
  LogOut,
  X,
  Wrench,
  Home,
  TrendingUp,
  Tag,
  Quote,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface AdminSidebarProps {
  onClose?: () => void;
}

export default function AdminSidebar({ onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Product Inquiries",
      href: "/admin/inquiries?type=quote",
      icon: Tag,
    },
    {
      name: "General Contact Inquiries",
      href: "/admin/inquiries?type=contact",
      icon: Inbox,
    },
    {
      name: "Hero Slides",
      href: "/admin/hero",
      icon: Images,
    },
    {
      name: "Products",
      href: "/admin/products",
      icon: ShoppingBag,
    },
    {
      name: "Testimonials",
      href: "/admin/testimonials",
      icon: Quote,
    },
    {
      name: "Market & Revenue Stats",
      href: "/admin/stats",
      icon: TrendingUp,
    },
    {
      name: "Branch Contact Settings",
      href: "/admin/contact",
      icon: Contact,
    },
  ];

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="flex flex-col h-full w-64 bg-zinc-950 text-zinc-100 border-r border-zinc-900">
      {/* Sidebar Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-900 bg-black">
        <div className="flex items-center gap-2">
          <Wrench className="w-6 h-6 text-amber-500" />
          <span className="font-bold text-lg tracking-wider text-white">
            PROSTEELS <span className="text-xs text-amber-500 font-mono">CMS</span>
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden text-zinc-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 mb-4 transition-all duration-200"
        >
          <Home className="w-5 h-5 text-amber-500" />
          Back to Home Page
        </Link>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10 font-bold"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-black" : "text-zinc-400 group-hover:text-zinc-100"}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile & Logout */}
      <div className="p-4 border-t border-zinc-900 bg-zinc-950 space-y-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-zinc-900 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
