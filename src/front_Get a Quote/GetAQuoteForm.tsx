"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  User,
  Mail,
  MessageSquare,
  Package,
  ChevronRight,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { submitQuoteInquiry, validateQuotePayload, ValidationErrors } from "@/back_Get a Quote/quoteService";

const BRANCH_OPTIONS = [
  {
    id: "chattipparamba",
    name: "Chattipparamba",
    subtitle: "Central Store",
  },
  {
    id: "vengara",
    name: "Vengara",
    subtitle: "Retail Hub",
  },
  {
    id: "nelloli",
    name: "Nelloli",
    subtitle: "Logistics Depot",
  },
];

const PRODUCT_OPTIONS = [
  "Roofing Sheets",
  "V-Board",
  "Welded Mesh",
  "Cement Board",
  "Other",
];

const URGENCY_OPTIONS = [
  "As soon as possible",
  "Within 1 week",
  "Within 1 month",
  "Just Enquiring",
];

const CONTACT_METHODS = [
  { id: "WhatsApp", label: "WhatsApp", icon: MessageSquare },
  { id: "Phone Call", label: "Phone Call", icon: PhoneCall },
  { id: "Email", label: "Email", icon: Mail },
];

export default function GetAQuoteForm() {
  const [selectedBranch, setSelectedBranch] = useState<string>("Chattipparamba");

  const [formData, setFormData] = useState({
    customer_name: "",
    phone: "",
    email: "",
    product: "",
    quantity: "",
    delivery_location: "",
    urgency: "As soon as possible",
    preferred_contact: "WhatsApp",
    message: "",
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedBranchName, setSubmittedBranchName] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  const getShortBranchName = (fullOrShort: string) => {
    const lower = fullOrShort.toLowerCase();
    if (lower.includes("vengara")) return "Vengara";
    if (lower.includes("nelloli") || lower.includes("nellyoli")) return "Nelloli";
    return "Chattipparamba";
  };

  const handleBranchSelect = (branchName: string) => {
    setSelectedBranch(branchName);
    if (errors.branch) {
      setErrors((prev) => ({ ...prev, branch: undefined }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      branch: selectedBranch,
      customer_name: formData.customer_name,
      phone: formData.phone,
      email: formData.email,
      product: formData.product,
      quantity: formData.quantity,
      delivery_location: formData.delivery_location,
      urgency: formData.urgency,
      preferred_contact: formData.preferred_contact,
      message: formData.message,
    };

    const validationErrors = validateQuotePayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/get-a-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setSubmittedBranchName(getShortBranchName(selectedBranch));
        setSubmitSuccess(true);
        resetForm();
      } else {
        const fallbackRes = await submitQuoteInquiry(payload);
        if (fallbackRes.success) {
          setSubmittedBranchName(getShortBranchName(selectedBranch));
          setSubmitSuccess(true);
          resetForm();
        } else {
          setServerError(fallbackRes.error || "Unable to submit your enquiry. Please try again.");
        }
      }
    } catch (err) {
      console.error("[front_Get a Quote] Submit Error:", err);
      const fallbackRes = await submitQuoteInquiry(payload);
      if (fallbackRes.success) {
        setSubmittedBranchName(getShortBranchName(selectedBranch));
        setSubmitSuccess(true);
        resetForm();
      } else {
        setServerError("Unable to submit your enquiry. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      customer_name: "",
      phone: "",
      email: "",
      product: "",
      quantity: "",
      delivery_location: "",
      urgency: "As soon as possible",
      preferred_contact: "WhatsApp",
      message: "",
    });
    setErrors({});
  };

  const activeBranchShort = getShortBranchName(selectedBranch);

  return (
    <div className="w-full bg-[#09090b] text-white min-h-screen pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 selection:bg-red-600 selection:text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* PAGE HEADER */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/30 bg-red-600/10 text-red-500 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 shadow-inner">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>SEND MESSAGE TO SELECTED BRANCH</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4">
            Direct Branch <span className="text-red-600">Inquiry</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose a branch location and submit your query for immediate response on product pricing, availability & steel orders.
          </p>
        </div>

        {/* FULL SIZE FORM CARD (Solid dark bg, no gradient) */}
        <div className="bg-[#121215] border border-zinc-800 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          
          {submitSuccess ? (
            <div className="py-10 text-center space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  Your enquiry has been submitted successfully.
                </h2>
                <p className="text-red-500 font-bold text-sm sm:text-base">
                  Selected branch: <span className="underline">{submittedBranchName}</span>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 max-w-lg mx-auto text-slate-300 text-sm leading-relaxed">
                Thank you. Our branch team will contact you shortly.
              </div>

              <button
                type="button"
                onClick={() => setSubmitSuccess(false)}
                className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-sm transition-all duration-200 shadow-lg shadow-red-600/20"
              >
                <span>Submit Another Request</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10" noValidate>
              
              {serverError && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                  <span>{serverError}</span>
                </div>
              )}

              {/* 1. BRANCH SELECTION */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    1. Select Branch Location <span className="text-red-500">*</span>
                  </label>
                  {errors.branch && (
                    <span className="text-xs font-semibold text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.branch}
                    </span>
                  )}
                </div>

                {/* Mobile Dropdown (< sm) */}
                <div className="block sm:hidden">
                  <select
                    value={selectedBranch}
                    onChange={(e) => handleBranchSelect(e.target.value)}
                    className={`w-full bg-zinc-900 border ${
                      errors.branch ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                    } rounded-xl px-4 py-3 text-sm text-white outline-none cursor-pointer`}
                  >
                    <option value="" disabled className="bg-zinc-900 text-slate-500">
                      -- Select Branch Location --
                    </option>
                    {BRANCH_OPTIONS.map((branch) => (
                      <option key={branch.id} value={branch.name} className="bg-zinc-900 text-white">
                        {branch.name} ({branch.subtitle})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Desktop Cards (>= sm) */}
                <div className="hidden sm:grid sm:grid-cols-3 gap-3">
                  {BRANCH_OPTIONS.map((branch) => {
                    const isSelected = selectedBranch === branch.name;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => handleBranchSelect(branch.name)}
                        className={`group relative p-4 rounded-2xl text-left transition-all duration-200 flex flex-col justify-between border ${
                          isSelected
                            ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/20 ring-2 ring-red-500/50"
                            : "bg-zinc-900 hover:bg-zinc-800 text-slate-300 border-zinc-800"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`p-2 rounded-xl text-xs font-bold ${
                              isSelected ? "bg-white/20 text-white" : "bg-zinc-800 text-slate-400"
                            }`}
                          >
                            <Building2 className="w-4 h-4" />
                          </span>

                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                              isSelected ? "border-white bg-white text-red-600" : "border-zinc-700 bg-transparent"
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-4 h-4 fill-current" />}
                          </span>
                        </div>

                        <div>
                          <p className="font-extrabold text-base text-white tracking-tight">
                            {branch.name}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 leading-tight ${
                              isSelected ? "text-white/90 font-medium" : "text-slate-400"
                            }`}
                          >
                            {branch.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. CUSTOMER DETAILS */}
              <div className="space-y-4">
                <div className="pb-2 border-b border-zinc-800 flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <User className="w-4 h-4 text-red-500" />
                    <span>2. Customer Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-500">* Required fields</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className={`w-full bg-zinc-900 border ${
                        errors.customer_name ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200`}
                    />
                    {errors.customer_name && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.customer_name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 Phone number"
                      className={`w-full bg-zinc-900 border ${
                        errors.phone ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Email Address <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className={`w-full bg-zinc-900 border ${
                        errors.email ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. PRODUCT & QUOTATION DETAILS */}
              <div className="space-y-4">
                <div className="pb-2 border-b border-zinc-800">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Package className="w-4 h-4 text-red-500" />
                    <span>3. Product & Quotation Details</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Product */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Product / Material <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`w-full bg-zinc-900 border ${
                        errors.product ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                      } rounded-xl px-4 py-3 text-sm text-white outline-none cursor-pointer`}
                    >
                      <option value="" disabled className="bg-zinc-900 text-slate-500">
                        -- Select Product / Material --
                      </option>
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-zinc-900 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.product}
                      </p>
                    )}
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Quantity / Approx. Requirement
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="Example: 500 sq.ft / 20 sheets / 100 kg"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200"
                    />
                  </div>

                  {/* Delivery Location */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Delivery Location
                    </label>
                    <input
                      type="text"
                      name="delivery_location"
                      value={formData.delivery_location}
                      onChange={handleChange}
                      placeholder="Enter delivery location / area"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200"
                    />
                  </div>

                  {/* Urgency */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Urgency / Required By
                    </label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3 text-sm text-white outline-none cursor-pointer"
                    >
                      {URGENCY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-zinc-900 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 4. REQUIREMENT / MESSAGE */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-300">
                    Requirement / Message <span className="text-red-500">*</span>
                  </label>
                  {errors.message && (
                    <span className="text-xs font-semibold text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </span>
                  )}
                </div>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your requirement or questions here..."
                  className={`w-full bg-zinc-900 border ${
                    errors.message ? "border-red-500" : "border-zinc-800 focus:border-red-600"
                  } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none resize-none`}
                />
              </div>

              {/* 5. PREFERRED CONTACT METHOD */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  Preferred Contact Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {CONTACT_METHODS.map((method) => {
                    const Icon = method.icon;
                    const isSelected = formData.preferred_contact === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, preferred_contact: method.id }))
                        }
                        className={`py-3 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border ${
                          isSelected
                            ? "bg-red-600 text-white border-red-600 shadow-md"
                            : "bg-zinc-900 text-slate-400 border-zinc-800 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{method.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. SUBMIT BUTTON */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-base sm:text-lg transition-all duration-200 shadow-xl shadow-red-600/25 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 shrink-0" />
                      <span>Submit Inquiry to {activeBranchShort}</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </div>
    </div>
  );
}
