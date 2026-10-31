"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, ShoppingBag, Images, CheckCircle, ArrowRight, Inbox, MapPin, Tag } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { createClient } from "@/lib/supabase/client";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    totalHeroSlides: 0,
    productInquiries: 0,
    contactInquiries: 0,
    totalBranches: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchStats() {
      try {
        const [
          { count: totalProductsCount },
          { count: activeProductsCount },
          { count: totalHeroCount },
          { count: contactInquiriesCount },
          { count: quoteInquiriesCount },
          { count: totalBranchesCount },
        ] = await Promise.all([
          supabase.from("products").select("*", { count: "exact", head: true }),
          supabase.from("products").select("*", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("hero_slides").select("*", { count: "exact", head: true }),
          supabase.from("contact_inquiries").select("*", { count: "exact", head: true }),
          supabase.from("get_quote_inquiries").select("*", { count: "exact", head: true }),
          supabase.from("contact_branches").select("*", { count: "exact", head: true }),
        ]);

        setStats({
          totalProducts: totalProductsCount || 0,
          activeProducts: activeProductsCount || 0,
          totalHeroSlides: totalHeroCount || 0,
          productInquiries: quoteInquiriesCount || 0,
          contactInquiries: contactInquiriesCount || 0,
          totalBranches: totalBranchesCount || 0,
        });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("Stats fetch error:", err);
        setError(err.message || "An unexpected error occurred while loading dashboard statistics.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchStats();
  }, [supabase]);

  if (isLoading) {
    return (
      <AdminLayout title="Dashboard">
        <div className="flex h-[50vh] items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout title="Dashboard">
        <div className="p-6 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl text-red-650 dark:text-red-400 font-medium">
          {error}
        </div>
      </AdminLayout>
    );
  }

  const statCards = [
    {
      name: "Product Inquiries",
      value: stats.productInquiries,
      description: "Direct product & quotation requests",
      icon: Tag,
      color: "border-amber-500",
      textColor: "text-amber-500",
      link: "/admin/inquiries?type=quote",
    },
    {
      name: "General Contact Inquiries",
      value: stats.contactInquiries,
      description: "Direct branch contact submissions",
      icon: Inbox,
      color: "border-red-500",
      textColor: "text-red-500",
      link: "/admin/inquiries?type=contact",
    },
    {
      name: "Total Products",
      value: stats.totalProducts,
      description: "All products in your catalog",
      icon: ShoppingBag,
      color: "border-blue-500",
      textColor: "text-blue-500",
      link: "/admin/products",
    },
    {
      name: "Active Products",
      value: stats.activeProducts,
      description: "Visible to public visitors",
      icon: CheckCircle,
      color: "border-emerald-500",
      textColor: "text-emerald-500",
      link: "/admin/products?filter=active",
    },
    {
      name: "Branch Locations",
      value: stats.totalBranches || 3,
      description: "Active business & store branches",
      icon: MapPin,
      color: "border-amber-500",
      textColor: "text-amber-500",
      link: "/admin/contact",
    },
    {
      name: "Total Hero Slides",
      value: stats.totalHeroSlides,
      description: "Carousel items created",
      icon: Images,
      color: "border-purple-500",
      textColor: "text-purple-500",
      link: "/admin/hero",
    },
  ];

  return (
    <AdminLayout title="Dashboard">
      {/* Intro section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg shadow-zinc-950/50">
        <div className="relative z-10 max-w-xl space-y-2">
          <h2 className="text-2xl font-bold">Welcome back, Admin</h2>
          <p className="text-sm text-zinc-400">
            Welcome to the PROSTEELS Content Management System. Use the sidebar to view customer inquiries, manage your hero slider, catalog products, and branch contact details.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-amber-500/10 to-transparent pointer-events-none" />
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.name}
              className={`bg-white dark:bg-zinc-900 border-l-4 ${card.color} border border-zinc-200 dark:border-zinc-850 rounded-xl p-5 shadow-xs flex flex-col justify-between`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {card.name}
                  </p>
                  <p className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-1">
                    {card.value}
                  </p>
                </div>
                <div className={`p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-100 dark:border-zinc-800 ${card.textColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between">
                <span className="text-xs text-zinc-500">{card.description}</span>
                <Link
                  href={card.link}
                  className="text-xs font-semibold text-amber-600 dark:text-amber-500 hover:text-amber-700 hover:underline flex items-center gap-1"
                >
                  Manage <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}

