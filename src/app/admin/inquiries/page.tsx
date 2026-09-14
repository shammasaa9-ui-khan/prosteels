/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Trash2,
  Phone,
  Mail,
  Building2,
  Calendar,
  Search,
  RefreshCw,
  Inbox,
  AlertTriangle,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { createClient } from "@/lib/supabase/client";
import { ContactInquiry } from "@/types/database";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranchFilter, setSelectedBranchFilter] = useState("ALL");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [inquiryToDelete, setInquiryToDelete] = useState<ContactInquiry | null>(null);

  const supabase = createClient();

  const fetchInquiries = async (showRefresh = false) => {
    if (showRefresh) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from("contact_inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      setInquiries((data as ContactInquiry[]) || []);
    } catch (err: unknown) {
      console.error("Fetch contact inquiries error:", err);
      setError(
        err instanceof Error ? err.message : "Failed to load customer inquiries."
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [supabase]);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const { error: deleteError } = await supabase
        .from("contact_inquiries")
        .delete()
        .eq("id", id)
        .select();

      if (deleteError) {
        throw deleteError;
      }

      setInquiries((prev) => prev.filter((item) => item.id !== id));
      setInquiryToDelete(null);
    } catch (err: unknown) {
      console.error("Delete inquiry error:", err);
      alert(
        err instanceof Error ? err.message : "Failed to delete inquiry from database. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Helper to resolve official branch name for WhatsApp reply and badge display
  const getOfficialBranchName = (branch: string): string => {
    if (!branch) return "PROSTEELS-Tubes & Sheets (Chattipparamba)";
    const b = branch.toLowerCase();
    if (b.includes("vengara") || b.includes("branch 2")) {
      return "PROSTEELS-Tubes & Sheets (Vengara)";
    }
    if (b.includes("nelloli") || b.includes("nellyoli") || b.includes("branch 3")) {
      return "PROSTEELS-Building Materials (Nelloli)";
    }
    return "PROSTEELS-Tubes & Sheets (Chattipparamba)";
  };

  // Filtered inquiries list
  const filteredInquiries = inquiries.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.email && item.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.branch.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBranch =
      selectedBranchFilter === "ALL" ||
      item.branch.toLowerCase().includes(selectedBranchFilter.toLowerCase());

    return matchesSearch && matchesBranch;
  });

  // Extract unique branches for quick filtering
  const uniqueBranches = Array.from(
    new Set(inquiries.map((i) => i.branch.split("(")[0].trim()))
  );

  return (
    <AdminLayout title="Customer Inquiries">
      <div className="space-y-6">
        {/* TOP TOOLBAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-4 sm:p-5 rounded-2xl shadow-lg">
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Inbox className="w-5 h-5 text-amber-500" />
              <span>Direct Customer Inquiries</span>
              <span className="ml-2 text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                {inquiries.length} Total
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Messages and product inquiries submitted by website visitors per branch.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchInquiries(true)}
              disabled={isRefreshing || isLoading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 border border-zinc-700 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* SEARCH & BRANCH FILTERS */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* SEARCH INPUT */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search name, phone, email or requirement..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 transition"
            />
          </div>

          {/* BRANCH FILTER PILLS */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedBranchFilter("ALL")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedBranchFilter === "ALL"
                  ? "bg-amber-500 text-black shadow-md"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
              }`}
            >
              All Branches
            </button>
            {uniqueBranches.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBranchFilter(b)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedBranchFilter === b
                    ? "bg-amber-500 text-black shadow-md"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT STATES */}
        {isLoading ? (
          <div className="flex h-64 items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-850">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          </div>
        ) : error ? (
          <div className="p-6 bg-red-950/30 border border-red-900/50 rounded-2xl text-red-400 font-medium text-sm">
            {error}
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-zinc-900/40 rounded-2xl border border-zinc-800/80">
            <Inbox className="w-12 h-12 text-zinc-600 mb-3" />
            <h3 className="text-base font-bold text-white">No Inquiries Found</h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm">
              {searchQuery || selectedBranchFilter !== "ALL"
                ? "No customer messages match your search filter."
                : "When customers submit the contact inquiry form, their details will appear here."}
            </p>
          </div>
        ) : (
          /* INQUIRIES LIST / CARDS GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInquiries.map((item) => {
              const officialBranchName = getOfficialBranchName(item.branch);
              const whatsappMessage = `Hi ${item.name}, thank you for contacting ${officialBranchName}.`;

              return (
                <div
                  key={item.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 hover:border-zinc-700 transition"
                >
                  {/* CARD HEADER */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-red-500/10 text-red-400 border border-red-500/20">
                          <Building2 className="w-3 h-3" />
                          {officialBranchName}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white">{item.name}</h3>
                    </div>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => setInquiryToDelete(item)}
                      disabled={deletingId === item.id}
                      title="Delete Inquiry"
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 border border-zinc-700/60 hover:border-red-500/30 transition shrink-0"
                    >
                      {deletingId === item.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* CONTACT DETAILS & MESSAGE */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex items-center gap-1.5 font-bold text-amber-400 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-500" />
                        {item.phone}
                      </a>

                      {item.email && (
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-amber-400 transition truncate max-w-[200px]"
                        >
                          <Mail className="w-3.5 h-3.5 text-zinc-400" />
                          {item.email}
                        </a>
                      )}
                    </div>

                    <div className="bg-black/50 border border-zinc-800/80 rounded-xl p-3 text-xs text-zinc-200 leading-relaxed font-medium">
                      <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1">Requirement / Message:</p>
                      <p className="whitespace-pre-wrap">{item.message}</p>
                    </div>
                  </div>

                  {/* FOOTER DATE */}
                  <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-zinc-500" />
                      {new Date(item.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>

                    <a
                      href={`https://wa.me/${item.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        whatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition"
                    >
                      Reply on WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* DELETE CONFIRMATION MODAL */}
        {inquiryToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3 text-red-400">
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Delete Inquiry?</h3>
                  <p className="text-xs text-zinc-400">This action cannot be undone.</p>
                </div>
              </div>

              <p className="text-xs text-zinc-300 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                Are you sure you want to delete inquiry from <span className="text-white font-bold">{inquiryToDelete.name}</span> ({inquiryToDelete.branch})?
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setInquiryToDelete(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(inquiryToDelete.id)}
                  disabled={deletingId === inquiryToDelete.id}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 transition shadow-md disabled:opacity-50"
                >
                  {deletingId === inquiryToDelete.id ? "Deleting..." : "Confirm Delete"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
