"use client";

import React, { useEffect, useState } from "react";
import { Send, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ContactBranch } from "@/types/database";

const DEFAULT_BRANCHES: Partial<ContactBranch>[] = [
  {
    branch_name: "PROSTEELS-Tubes & Sheets (Chattipparamba)",
    branch_order: 1,
  },
  {
    branch_name: "PROSTEELS-Tubes & Sheets (Vengara)",
    branch_order: 2,
  },
  {
    branch_name: "PROSTEELS-Building Materials (Nelloli)",
    branch_order: 3,
  },
];

export default function HomeInquiryForm() {
  const [branches, setBranches] = useState<Partial<ContactBranch>[]>(DEFAULT_BRANCHES);
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [selectedFullBranchName, setSelectedFullBranchName] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function loadBranches() {
      try {
        const { data, error } = await supabase
          .from("contact_branches")
          .select("*")
          .order("branch_order", { ascending: true });

        if (!error && data && data.length > 0) {
          setBranches(data);
        }
      } catch (err) {
        console.error("Failed to load branches for inquiry form:", err);
      }
    }
    loadBranches();
  }, [supabase]);

  const getShortBranchName = (fullName: string, order?: number): string => {
    const n = (fullName || "").toLowerCase();
    if (n.includes("chatti") || order === 1) return "Chattipparamba";
    if (n.includes("vengara") || order === 2) return "Vengara";
    if (n.includes("nell") || order === 3) return "Nelloli";
    return fullName.replace(/^PROSTEELS[-:]?\s*/i, "").split("(")[0].trim() || "Branch";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedFullBranchName) {
      setErrorMessage("Please select a target branch.");
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const { error: insertError } = await supabase
        .from("contact_inquiries")
        .insert({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || null,
          branch: selectedFullBranchName,
          message: formData.message.trim(),
        });

      if (insertError) {
        throw insertError;
      }

      setIsSuccess(true);
    } catch (err: unknown) {
      console.error("Inquiry submission error:", err);
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-zinc-950 px-4 py-10 sm:py-16 text-slate-900">
      <div className="relative z-10 mx-auto max-w-2xl">
        {/* CARD CONTAINER */}
        <div className="rounded-2xl bg-slate-50 p-5 sm:p-7 border border-slate-200/80 shadow-xl">
          {/* HEADER */}
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase text-red-600 bg-red-100/90 mb-2 shadow-xs">
              SEND MESSAGE TO SELECTED BRANCH
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Direct Branch Inquiry
            </h2>

            <p className="mt-1.5 text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-medium">
              Choose a branch location and submit your query for immediate response on product
              pricing, availability &amp; steel orders.
            </p>
          </div>

          {isSuccess ? (
            <div className="py-8 text-center flex flex-col items-center justify-center space-y-3">
              <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Inquiry Sent Successfully!</h3>
              <p className="text-xs text-slate-600 max-w-xs">
                Thank you for contacting <span className="font-bold text-slate-900">{selectedBranch || "our team"}</span>. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setSelectedBranch("");
                  setSelectedFullBranchName("");
                  setFormData({ name: "", phone: "", email: "", message: "" });
                }}
                className="mt-3 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-xs transition shadow-md shadow-red-600/20"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* TARGET BRANCH SELECTOR */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  SELECT TARGET BRANCH *
                </label>

                {/* MOBILE VIEW DROPDOWN (< 640px) */}
                <div className="block sm:hidden">
                  <select
                    value={selectedFullBranchName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedFullBranchName(val);
                      if (val) {
                        const match = branches.find((b) => b.branch_name === val);
                        const shortName = match
                          ? getShortBranchName(match.branch_name || "", match.branch_order)
                          : val;
                        setSelectedBranch(shortName);
                        setErrorMessage(null);
                      } else {
                        setSelectedBranch("");
                      }
                    }}
                    className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-xs font-bold transition shadow-xs outline-none focus:ring-1 focus:ring-red-600 ${
                      !selectedFullBranchName
                        ? "text-slate-400 border-slate-300"
                        : "text-slate-900 border-slate-200 focus:border-red-600"
                    }`}
                    required
                  >
                    <option value="" disabled className="text-slate-400 font-normal">
                      -- Select Target Branch * --
                    </option>
                    {branches.map((b, idx) => {
                      const fullName = b.branch_name || "";
                      const shortName = getShortBranchName(fullName, b.branch_order || idx + 1);
                      return (
                        <option
                          key={b.id || b.branch_order || idx}
                          value={fullName}
                          className="text-slate-900 font-bold py-1"
                        >
                          {shortName}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* DESKTOP VIEW BUTTONS (>= 640px) */}
                <div className="hidden sm:grid grid-cols-3 gap-2">
                  {branches.map((b, idx) => {
                    const fullName = b.branch_name || "";
                    const shortName = getShortBranchName(fullName, b.branch_order || idx + 1);
                    const isSelected = selectedFullBranchName === fullName;

                    return (
                      <button
                        key={b.id || b.branch_order || idx}
                        type="button"
                        onClick={() => {
                          setSelectedFullBranchName(fullName);
                          setSelectedBranch(shortName);
                          setErrorMessage(null);
                        }}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-between shadow-xs ${
                          isSelected
                            ? "bg-red-600 text-white shadow-md shadow-red-600/30 border border-red-600"
                            : "bg-white text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/60"
                        }`}
                      >
                        <span className="truncate">{shortName}</span>
                        {isSelected && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* NAME + PHONE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* NAME */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full bg-white border border-slate-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-slate-400 outline-none text-xs font-medium transition shadow-xs"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 Phone number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full bg-white border border-slate-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-slate-400 outline-none text-xs font-medium transition shadow-xs"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  EMAIL ADDRESS (OPTIONAL)
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full bg-white border border-slate-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-slate-400 outline-none text-xs font-medium transition shadow-xs"
                />
              </div>

              {/* REQUIREMENT / MESSAGE */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  REQUIREMENT / MESSAGE *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Write your requirement or questions here..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full bg-white border border-slate-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-slate-400 outline-none text-xs font-medium transition resize-none shadow-xs"
                />
              </div>

              {/* ERROR */}
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs font-semibold text-red-600">
                  {errorMessage}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm rounded-lg transition shadow-md shadow-red-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Submitting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {selectedBranch
                        ? `Submit Inquiry to ${selectedBranch}`
                        : "Submit Branch Inquiry"}
                    </span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
