/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Send,
  Building2,
  CheckCircle2,
  Navigation,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ContactBranch } from "@/types/database";

// Fallback branch data if DB has no records yet
const DEFAULT_BRANCHES: ContactBranch[] = [
  {
    id: "branch-1",
    branch_name: "PROSTEELS-Tubes & Sheets (Chattipparamba)",
    phone: "+91 97479 73134",
    whatsapp: "919747973134",
    email: "chattipparamba@prosteels.com",
    address:
      "Main Road, Chattipparamba, Malappuram District, Kerala - 676504",
    map_url: "https://maps.google.com/?q=Chattiparamba+Malappuram",
    working_hours: "Mon - Sat: 8:00 AM - 6:30 PM",
    branch_order: 1,
  },
  {
    id: "branch-2",
    branch_name: "PROSTEELS-Tubes & Sheets (Vengara)",
    phone: "+91 97479 73135",
    whatsapp: "919747973134",
    email: "vengara@prosteels.com",
    address:
      "Vengara Junction, Main Road, Vengara, Malappuram - 676304",
    map_url: "https://maps.google.com/?q=Vengara+Malappuram",
    working_hours: "Mon - Sat: 8:30 AM - 7:00 PM",
    branch_order: 2,
  },
  {
    id: "branch-3",
    branch_name: "PROSTEELS-Building Materials (Nelloli)",
    phone: "+91 97479 73136",
    whatsapp: "919747973134",
    email: "nellyoli@prosteels.com",
    address:
      "Bypass Road, Nellyoli, Malappuram District, Kerala - 676505",
    map_url: "https://maps.google.com/?q=Nelloli+Malappuram",
    working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
    branch_order: 3,
  },
];

const BRANCH_BADGES: Record<
  number,
  { tag: string; desc: string; image: string }
> = {
  1: {
    tag: "PROSTEELS - CHATTIPPARAMBA",
    desc: "Central Operations & Executive Inquiries",
    image: "/images/homecard.webp",
  },
  2: {
    tag: "PROSTEELS - VENGARA",
    desc: "Retail Display & Customer Assistance",
    image: "/images/homecard.webp",
  },
  3: {
    tag: "PROSTEELS - NELLOLI",
    desc: "Bulk Steel Distribution & Logistics",
    image: "/images/homecard.webp",
  },
};

export default function ContactPage() {
  const [branches, setBranches] =
    useState<ContactBranch[]>(DEFAULT_BRANCHES);

  const [selectedBranch, setSelectedBranch] = useState<string>(
    "Chattipparamba (Head Office)"
  );

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    branch: "Chattipparamba (Head Office)",
    message: "",
  });

  const [submitError, setSubmitError] = useState<string | null>(
    null
  );

  const supabase = createClient();

  useEffect(() => {
    async function loadBranches() {
      try {
        const { data, error } = await supabase
          .from("contact_branches")
          .select("*")
          .order("branch_order", { ascending: true });

        if (!error && data && data.length > 0) {
          const dbBranches = data as ContactBranch[];
          const finalBranches: ContactBranch[] = [...dbBranches];

          // Ensure fallback defaults for 1, 2, 3 if missing
          DEFAULT_BRANCHES.forEach((def) => {
            if (
              !finalBranches.some(
                (b) => b.branch_order === def.branch_order
              )
            ) {
              finalBranches.push(def);
            }
          });

          finalBranches.sort(
            (a, b) => (a.branch_order || 0) - (b.branch_order || 0)
          );

          setBranches(finalBranches);

          if (finalBranches[0]?.branch_name) {
            setSelectedBranch(finalBranches[0].branch_name);

            setFormData((prev) => ({
              ...prev,
              branch: finalBranches[0].branch_name,
            }));
          }
        }
      } catch (err) {
        console.error(
          "Failed to load branches from Supabase:",
          err
        );
      }
    }

    loadBranches();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(
          resData.error || "Failed to submit inquiry."
        );
      }

      setFormSubmitted(true);
    } catch (err: unknown) {
      console.error("Failed to submit inquiry:", err);

      const errMsg =
        err instanceof Error
          ? err.message
          : (err as { message?: string })?.message;

      setSubmitError(
        errMsg ||
          "Failed to submit inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-zinc-900 min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-12 px-4 sm:px-6 lg:px-8 selection:bg-red-600 selection:text-white">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="max-w-7xl mx-auto pt-2 pb-10 text-center">

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-600 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 shadow-sm">

          <Building2 className="w-4 h-4 text-red-600" />

          <span>
            3 Regional Branches Across Kerala
          </span>

        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4 font-sans">

          Contact Our{" "}

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-rose-600">
            Prosteels Branches
          </span>

        </h1>

      </div>

      {/* =====================================================
          BRANCH CARDS
      ====================================================== */}
      <div className="max-w-7xl mx-auto mb-20">

        <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200">

          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-600 bg-red-50 px-3.5 py-1.5 rounded-xl">

            <ShieldCheck className="w-4 h-4 text-red-600" />

            3 Active Locations

          </span>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {branches.map((branch) => {

            const badgeInfo =
              BRANCH_BADGES[branch.branch_order] ||
              BRANCH_BADGES[1];

            const isSelected =
              selectedBranch === branch.branch_name;

            return (
              <div
                key={branch.id || branch.branch_order}
                onClick={() => {
                  setSelectedBranch(branch.branch_name);

                  setFormData((prev) => ({
                    ...prev,
                    branch: branch.branch_name,
                  }));
                }}
                className={`group relative flex flex-col justify-between min-h-[450px] sm:min-h-[470px] rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden backdrop-blur-xl border-0 shadow-lg ${
                  isSelected
                    ? "ring-2 ring-red-600 shadow-xl shadow-red-950/20"
                    : "hover:shadow-xl"
                }`}
              >

                {/* =================================================
                    BACKGROUND IMAGE
                    NO HOVER ZOOM
                    NO SCALE
                ================================================== */}
                <img
                  src={badgeInfo.image}
                  alt={branch.branch_name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* =================================================
                    NO DARK COVER / NO GRADIENT
                ================================================== */}

                {/* =================================================
                    TOP BADGE
                ================================================== */}
                <div className="relative z-10 p-4 sm:p-5 flex items-start justify-between">

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider bg-red-600/90 backdrop-blur-md text-white shadow-sm border border-red-500/30">

                    {badgeInfo.tag}

                  </span>

                </div>

                {/* =================================================
                    CONTENT
                ================================================== */}
                <div className="relative z-10 p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">

                  <div>

                    {/* BRANCH TITLE */}
                    <div className="mb-3 pb-2 border-b border-white/30">

                      <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug drop-shadow-lg">
                        {branch.branch_name}
                      </h3>

                    </div>

                    {/* =================================================
                        CONTACT DETAILS
                        NO BOX BACKGROUNDS
                    ================================================== */}
                    <div className="space-y-2.5">

                      {/* PHONE */}
                      <div className="flex items-start gap-3 py-0.5">

                        <div className="p-2 rounded-xl bg-red-600 text-white shrink-0 mt-0.5 shadow-md">

                          <Phone className="w-5 h-5" />

                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="text-xs font-extrabold text-white uppercase tracking-wider leading-none mb-1 drop-shadow-md">
                            Contact Number
                          </p>

                          <a
                            href={`tel:${branch.phone}`}
                            className="text-base sm:text-lg font-black text-white hover:text-red-200 transition block truncate drop-shadow-md"
                          >
                            {branch.phone || "Not set"}
                          </a>

                        </div>

                      </div>

                      {/* EMAIL */}
                      <div className="flex items-start gap-3 py-0.5">

                        <div className="p-2 rounded-xl bg-red-600 text-white shrink-0 mt-0.5 shadow-md">

                          <Mail className="w-5 h-5" />

                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="text-xs font-extrabold text-white uppercase tracking-wider leading-none mb-1 drop-shadow-md">
                            Email Address
                          </p>

                          <a
                            href={`mailto:${branch.email}`}
                            className="text-base sm:text-lg font-bold text-white hover:text-red-200 transition block truncate drop-shadow-md"
                          >
                            {branch.email ||
                              "info@prosteels.com"}
                          </a>

                        </div>

                      </div>

                      {/* LOCATION / ADDRESS */}
                      <div className="flex items-start gap-3 py-0.5">

                        <div className="p-2 rounded-xl bg-red-600 text-white shrink-0 mt-0.5 shadow-md">

                          <MapPin className="w-5 h-5" />

                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="text-xs font-extrabold text-white uppercase tracking-wider leading-none mb-1 drop-shadow-md">
                            Location / Address
                          </p>

                          <p className="text-sm sm:text-base text-white leading-snug font-bold drop-shadow-md">
                            {branch.address ||
                              "Kerala, India"}
                          </p>

                        </div>

                      </div>

                      {/* WORKING HOURS */}
                      <div className="flex items-center gap-3 py-0.5 text-white">

                        <div className="p-2 rounded-xl bg-red-600 text-white shrink-0 shadow-md">

                          <Clock className="w-5 h-5" />

                        </div>

                        <span className="truncate text-sm sm:text-base font-bold drop-shadow-md">
                          {branch.working_hours ||
                            "Mon - Sat: 8:00 AM - 6:00 PM"}
                        </span>

                      </div>

                    </div>
                  </div>

                  {/* =================================================
                      BOTTOM ACTION BUTTONS
                  ================================================== */}
                  <div className="pt-2 space-y-2">

                    {/* CALL + WHATSAPP */}
                    <div className="grid grid-cols-2 gap-2">

                      {/* CALL */}
                      <a
                        href={`tel:${branch.phone}`}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition shadow-md"
                      >

                        <Phone className="w-3.5 h-3.5" />

                        Call Branch

                      </a>

                      {/* WHATSAPP */}
                      <a
                        href={
                          branch.whatsapp
                            ? branch.whatsapp.startsWith(
                                "http"
                              )
                              ? branch.whatsapp
                              : `https://wa.me/${branch.whatsapp.replace(
                                  /[^0-9]/g,
                                  ""
                                )}`
                            : "https://wa.me/919747973134"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-md"
                      >

                        <MessageSquare className="w-3.5 h-3.5" />

                        WhatsApp

                      </a>

                    </div>

                    {/* =================================================
                        GOOGLE MAPS - HIGHLIGHTED
                    ================================================== */}
                    {branch.map_url && (
                      <a
                        href={branch.map_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-red-600/95 hover:bg-red-500 border border-red-400/70 text-white font-bold text-xs transition shadow-lg shadow-red-950/30"
                      >

                        <Navigation className="w-3.5 h-3.5 text-white" />

                        Google Maps Directions

                        <ExternalLink className="w-3 h-3 text-white/80 ml-auto" />

                      </a>
                    )}

                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* =====================================================
          INQUIRY FORM
      ====================================================== */}
      <div className="max-w-3xl mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-6 shadow-lg relative overflow-hidden">

        <div className="text-center max-w-lg mx-auto mb-5 relative z-10">

          <span className="inline-block px-3 py-0.5 rounded-full bg-red-100 text-red-600 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">
            Send Message to Selected Branch
          </span>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Direct Branch Inquiry
          </h2>

          <p className="text-zinc-600 text-xs sm:text-sm mt-1">
            Choose a branch location and submit your query
            for immediate response on product pricing,
            availability & steel orders.
          </p>

        </div>

        {formSubmitted ? (

          /* =================================================
             SUCCESS MESSAGE
          ================================================== */
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3 animate-fadeIn relative z-10">

            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">

              <CheckCircle2 className="w-6 h-6" />

            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Inquiry Received!
            </h3>

            <p className="text-zinc-700 text-xs sm:text-sm max-w-md mx-auto">

              Thank you for contacting our{" "}

              <span className="text-red-600 font-bold">
                {formData.branch}
              </span>{" "}

              team. We will get back to you shortly.

            </p>

            <button
              onClick={() => {
                setFormSubmitted(false);

                setFormData({
                  name: "",
                  phone: "",
                  email: "",
                  branch: selectedBranch,
                  message: "",
                });
              }}
              className="mt-2 px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold text-xs transition shadow-md"
            >
              Send Another Inquiry
            </button>

          </div>

        ) : (

          /* =================================================
             FORM
          ================================================== */
          <form
            onSubmit={handleSubmit}
            className="space-y-4 relative z-10"
          >

            {/* BRANCH SELECTOR */}
            <div>

              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Select Target Branch
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">

                {branches.map((b) => {

                  const n =
                    (b.branch_name || "").toLowerCase();

                  let fullName =
                    "PROSTEELS-Tubes & Sheets (Chattipparamba)";

                  let shortLabel = "Chattipparamba";

                  if (
                    n.includes("vengara") ||
                    b.branch_order === 2 ||
                    n.includes("branch 2")
                  ) {
                    fullName =
                      "PROSTEELS-Tubes & Sheets (Vengara)";

                    shortLabel = "Vengara";

                  } else if (
                    n.includes("nelloli") ||
                    n.includes("nellyoli") ||
                    b.branch_order === 3 ||
                    n.includes("branch 3")
                  ) {
                    fullName =
                      "PROSTEELS-Building Materials (Nelloli)";

                    shortLabel = "Nelloli";
                  }

                  const isChosen =
                    formData.branch === fullName ||
                    formData.branch === b.branch_name ||
                    (formData.branch
                      .toLowerCase()
                      .includes("chatti") &&
                      b.branch_order === 1) ||
                    (formData.branch
                      .toLowerCase()
                      .includes("vengara") &&
                      b.branch_order === 2) ||
                    (formData.branch
                      .toLowerCase()
                      .includes("nell") &&
                      b.branch_order === 3);

                  return (
                    <button
                      key={b.id || b.branch_order}
                      type="button"
                      onClick={() => {
                        setSelectedBranch(fullName);

                        setFormData((prev) => ({
                          ...prev,
                          branch: fullName,
                        }));
                      }}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-between ${
                        isChosen
                          ? "bg-red-600 text-white shadow-md"
                          : "bg-white text-zinc-700 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                      }`}
                    >

                      <span className="truncate">
                        {shortLabel}
                      </span>

                      {isChosen && (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white" />
                      )}

                    </button>
                  );
                })}

              </div>
            </div>

            {/* NAME + PHONE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

              {/* NAME */}
              <div>

                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                  Your Name *
                </label>

                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className="w-full bg-white border border-slate-300 focus:border-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-zinc-400 outline-none text-xs transition"
                />

              </div>

              {/* PHONE */}
              <div>

                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  required
                  placeholder="+91 Phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="w-full bg-white border border-slate-300 focus:border-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-zinc-400 outline-none text-xs transition"
                />

              </div>

            </div>

            {/* EMAIL */}
            <div>

              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                Email Address (Optional)
              </label>

              <input
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                className="w-full bg-white border border-slate-300 focus:border-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-zinc-400 outline-none text-xs transition"
              />

            </div>

            {/* MESSAGE */}
            <div>

              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                Requirement / Message *
              </label>

              <textarea
                required
                rows={3}
                placeholder="Write your requirement or questions here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }))
                }
                className="w-full bg-white border border-slate-300 focus:border-red-600 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder-zinc-400 outline-none text-xs transition resize-none"
              />

            </div>

            {/* ERROR */}
            {submitError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs font-semibold text-red-600">
                {submitError}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm rounded-lg transition shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >

              {isSubmitting ? (

                <span>
                  Submitting Inquiry...
                </span>

              ) : (

                <>
                  <Send className="w-3.5 h-3.5" />

                  <span>
                    Submit Inquiry to{" "}
                    {formData.branch.includes("Vengara")
                      ? "Vengara"
                      : formData.branch.includes("Nell")
                      ? "Nelloli"
                      : "Chattipparamba"}
                  </span>
                </>

              )}

            </button>

          </form>
        )}

      </div>
    </div>
  );
}