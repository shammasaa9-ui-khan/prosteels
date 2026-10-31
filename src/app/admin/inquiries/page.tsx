/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
  MessageSquare,
  FileText,
  Tag,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { createClient } from "@/lib/supabase/client";

export interface CombinedInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  branch: string;
  message: string;
  product?: string | null;
  quantity?: string | null;
  delivery_location?: string | null;
  urgency?: string | null;
  preferred_contact?: string | null;
  created_at: string;
  source: "quote" | "contact";
}

/**
 * Formats any phone number into a valid WhatsApp-compatible international number format (digits only).
 * If a 10-digit Indian number is provided, prepends '91'.
 */
export function formatWhatsAppPhone(phone: string): string {
  if (!phone) return "";
  let digits = phone.replace(/[^0-9]/g, "");
  if (digits.startsWith("0")) {
    digits = digits.substring(1);
  }
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return digits;
}

function InquiriesContent() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [inquiries, setInquiries] = useState<CombinedInquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranchFilter, setSelectedBranchFilter] = useState("ALL");
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<"ALL" | "quote" | "contact">(
    typeParam === "quote" ? "quote" : typeParam === "contact" ? "contact" : "ALL"
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [inquiryToDelete, setInquiryToDelete] = useState<CombinedInquiry | null>(null);

  const supabase = createClient();

  useEffect(() => {
    if (typeParam === "quote") {
      setSelectedTypeFilter("quote");
    } else if (typeParam === "contact") {
      setSelectedTypeFilter("contact");
    }
  }, [typeParam]);

  const fetchInquiries = async (showRefresh = false) => {
    if (showRefresh) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      const [quoteRes, contactRes] = await Promise.all([
        supabase.from("get_quote_inquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("contact_inquiries").select("*").order("created_at", { ascending: false }),
      ]);

      if (quoteRes.error) {
        console.error("Fetch quote inquiries error:", quoteRes.error);
      }
      if (contactRes.error) {
        console.error("Fetch contact inquiries error:", contactRes.error);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const quoteItems: CombinedInquiry[] = (quoteRes.data || []).map((q: any) => ({
        id: q.id,
        name: q.customer_name || q.name || "Customer",
        phone: q.phone || "",
        email: q.email || null,
        branch: q.branch || "Chattipparamba",
        message: q.message || "",
        product: q.product || null,
        quantity: q.quantity || null,
        delivery_location: q.delivery_location || null,
        urgency: q.urgency || null,
        preferred_contact: q.preferred_contact || null,
        created_at: q.created_at || new Date().toISOString(),
        source: "quote",
      }));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const contactItems: CombinedInquiry[] = (contactRes.data || []).map((c: any) => ({
        id: c.id,
        name: c.name || "Customer",
        phone: c.phone || "",
        email: c.email || null,
        branch: c.branch || "Chattipparamba",
        message: c.message || "",
        created_at: c.created_at || new Date().toISOString(),
        source: "contact",
      }));

      const merged = [...quoteItems, ...contactItems].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setInquiries(merged);
    } catch (err: unknown) {
      console.error("Fetch inquiries error:", err);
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

  const handleDelete = async (item: CombinedInquiry) => {
    setDeletingId(item.id);
    try {
      const table = item.source === "quote" ? "get_quote_inquiries" : "contact_inquiries";
      const { error: deleteError } = await supabase
        .from(table)
        .delete()
        .eq("id", item.id);

      if (deleteError) {
        throw deleteError;
      }

      setInquiries((prev) => prev.filter((i) => i.id !== item.id));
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

  const getOfficialBranchName = (branch: string): string => {
    if (!branch) return "Chattipparamba";
    const b = branch.toLowerCase();
    if (b.includes("vengara")) return "Vengara";
    if (b.includes("nelloli") || b.includes("nellyoli")) return "Nelloli";
    return "Chattipparamba";
  };

  const filteredInquiries = inquiries.filter((item) => {
    const matchesType =
      selectedTypeFilter === "ALL" || item.source === selectedTypeFilter;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.email && item.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.product && item.product.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesBranch =
      selectedBranchFilter === "ALL" ||
      item.branch.toLowerCase().includes(selectedBranchFilter.toLowerCase());

    return matchesType && matchesSearch && matchesBranch;
  });

  const quoteCount = inquiries.filter((i) => i.source === "quote").length;
  const contactCount = inquiries.filter((i) => i.source === "contact").length;

  const uniqueBranches = Array.from(
    new Set(inquiries.map((i) => getOfficialBranchName(i.branch)))
  );

  const getPageTitle = () => {
    if (selectedTypeFilter === "quote") return "Product Inquiries";
    if (selectedTypeFilter === "contact") return "General Contact Inquiries";
    return "Customer Inquiries";
  };

  return (
    <AdminLayout title={getPageTitle()}>
      <div className="space-y-6">
        {/* TOP TOOLBAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-4 sm:p-5 rounded-2xl shadow-lg">
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              {selectedTypeFilter === "quote" ? (
                <Tag className="w-5 h-5 text-amber-500" />
              ) : (
                <Inbox className="w-5 h-5 text-amber-500" />
              )}
              <span>
                {selectedTypeFilter === "quote"
                  ? "Product Inquiries & Quotation Requests"
                  : selectedTypeFilter === "contact"
                  ? "General Contact Inquiries"
                  : "All Customer Quotations & Inquiries"}
              </span>
              <span className="ml-2 text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                {filteredInquiries.length} {selectedTypeFilter === "ALL" ? "Total" : "Items"}
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {selectedTypeFilter === "quote"
                ? "Direct product quote requests submitted by customers."
                : selectedTypeFilter === "contact"
                ? "General inquiries and contact form submissions across branches."
                : "Quotation requests & customer inquiries submitted across all branches."}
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

        {/* CATEGORY TYPE TABS & SEARCH / BRANCH FILTERS */}
        <div className="space-y-4">
          {/* SECTION TYPE TABS (All / Product Inquiries / General Contact) */}
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 overflow-x-auto">
            <button
              onClick={() => setSelectedTypeFilter("ALL")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                selectedTypeFilter === "ALL"
                  ? "bg-amber-500 text-black shadow-md"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
              }`}
            >
              <span>All Inquiries</span>
              <span className="px-2 py-0.5 text-[10px] rounded-full bg-black/20 text-current font-mono">
                {inquiries.length}
              </span>
            </button>

            <button
              onClick={() => setSelectedTypeFilter("quote")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                selectedTypeFilter === "quote"
                  ? "bg-amber-500 text-black shadow-md"
                  : "bg-zinc-900 text-amber-400 border border-amber-500/30 hover:bg-zinc-850"
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Product Inquiries</span>
              <span className="px-2 py-0.5 text-[10px] rounded-full bg-amber-500/20 text-amber-300 font-mono">
                {quoteCount}
              </span>
            </button>

            <button
              onClick={() => setSelectedTypeFilter("contact")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                selectedTypeFilter === "contact"
                  ? "bg-amber-500 text-black shadow-md"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>General Contact</span>
              <span className="px-2 py-0.5 text-[10px] rounded-full bg-zinc-800 text-zinc-300 font-mono">
                {contactCount}
              </span>
            </button>
          </div>

          {/* SEARCH & BRANCH FILTERS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* SEARCH INPUT */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, phone, product, branch..."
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
        </div>

        {/* CONTENT STATES */}
        {isLoading ? (
          <div className="flex h-64 items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-800">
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
              {searchQuery || selectedBranchFilter !== "ALL" || selectedTypeFilter !== "ALL"
                ? "No customer submissions match your filter."
                : "When customers submit quote requests or contact inquiries, their details will appear here."}
            </p>
          </div>
        ) : (
          /* INQUIRIES LIST / CARDS GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInquiries.map((item) => {
              const officialBranchName = getOfficialBranchName(item.branch);
              const formattedPhone = formatWhatsAppPhone(item.phone);
              const whatsappMessage = `Hi ${item.name}, thank you for reaching out to PROSTEELS ${officialBranchName} regarding your request for ${
                item.product || "steel materials"
              }.`;
              const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(whatsappMessage)}`;

              return (
                <div
                  key={`${item.source}-${item.id}`}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 hover:border-zinc-700 transition"
                >
                  {/* CARD HEADER */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-red-600 text-white shadow-xs">
                          <Building2 className="w-3 h-3" />
                          {officialBranchName}
                        </span>

                        {item.source === "quote" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
                            <Tag className="w-3 h-3" />
                            Product Inquiry
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-zinc-800 text-zinc-400 border border-zinc-700">
                            <FileText className="w-3 h-3" />
                            General Contact
                          </span>
                        )}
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

                  {/* DETAILS GRID */}
                  <div className="space-y-2.5">
                    {/* PHONE & EMAIL */}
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

                    {/* METADATA GRID (Product, Quantity, Delivery Location, Urgency, Preferred Contact) */}
                    {(item.product || item.quantity || item.delivery_location || item.urgency || item.preferred_contact) && (
                      <div className="grid grid-cols-2 gap-2 text-xs bg-zinc-950 p-3 rounded-xl border border-zinc-800/80">
                        {item.product && (
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold uppercase block">Product</span>
                            <span className="text-white font-bold">{item.product}</span>
                          </div>
                        )}
                        {item.quantity && (
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold uppercase block">Quantity</span>
                            <span className="text-zinc-200">{item.quantity}</span>
                          </div>
                        )}
                        {item.delivery_location && (
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold uppercase block">Delivery Location</span>
                            <span className="text-zinc-200">{item.delivery_location}</span>
                          </div>
                        )}
                        {item.urgency && (
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold uppercase block">Urgency</span>
                            <span className="text-amber-400 font-semibold">{item.urgency}</span>
                          </div>
                        )}
                        {item.preferred_contact && (
                          <div className="col-span-2 pt-1.5 border-t border-zinc-900 flex items-center justify-between">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase">Customer Preferred Contact:</span>
                            <span className="text-emerald-400 font-extrabold text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                              {item.preferred_contact}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* MESSAGE */}
                    <div className="bg-black/50 border border-zinc-800/80 rounded-xl p-3 text-xs text-zinc-200 leading-relaxed font-medium">
                      <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1">Requirement / Message:</p>
                      <p className="whitespace-pre-wrap">{item.message}</p>
                    </div>
                  </div>

                  {/* FOOTER DATE & ALWAYS-VISIBLE WHATSAPP REPLY BUTTON */}
                  <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 text-zinc-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {new Date(item.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/50 transition-all duration-200 active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4 fill-current shrink-0" />
                      <span>Reply on WhatsApp</span>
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
                  onClick={() => handleDelete(inquiryToDelete)}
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

export default function AdminInquiriesPage() {
  return (
    <Suspense
      fallback={
        <AdminLayout title="Customer Inquiries">
          <div className="flex h-64 items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          </div>
        </AdminLayout>
      }
    >
      <InquiriesContent />
    </Suspense>
  );
}

