"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, User, Loader2, Home } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface AdminHeaderProps {
  onMenuToggle: () => void;
  title: string;
}

export default function AdminHeader({ onMenuToggle, title }: AdminHeaderProps) {
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setEmail(user?.email || "Admin");
      } catch (err) {
        console.error("Failed to load user in header:", err);
      } finally {
        setIsLoading(false);
      }
    }
    getUser();
  }, [supabase]);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-900 sticky top-0 z-20">
      {/* Page Title & Hamburger */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-1 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 focus:outline-none hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-zinc-850 dark:text-zinc-50 tracking-tight">
          {title}
        </h1>
      </div>

      {/* Admin User Info & Back to Home */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition shadow-sm"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-black" />
          </div>
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-400" />
          ) : (
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {email}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
