"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Save,
  TrendingUp,
  DollarSign,
  BarChart3,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { createClient } from "@/lib/supabase/client";
import { companyStats as defaultMarketStats } from "@/Data/companyStats";
import { statsData as defaultStats } from "@/Data/stats.data";

/* ─────────────── Types ─────────────── */

interface MarketForm {
  nse_label: string;
  nse_value: string;
  bse_label: string;
  bse_value: string;
  revenue_label: string;
  revenue_value: string;
}

interface StatField {
  number: string;
  suffix: string;
  label: string;
}

interface CompanyStatsForm {
  stat1: StatField;
  stat2: StatField;
  stat3: StatField;
  stat4: StatField;
  stat5: StatField;
  stat6: StatField;
}

const defaultCompanyForm = (): CompanyStatsForm => ({
  stat1: {
    number: String(defaultStats[0]?.number ?? 6),
    suffix: defaultStats[0]?.suffix ?? "+",
    label: defaultStats[0]?.label ?? "Years of Experience",
  },
  stat2: {
    number: String(defaultStats[1]?.number ?? 250),
    suffix: defaultStats[1]?.suffix ?? "+",
    label: defaultStats[1]?.label ?? "Happy Customers",
  },
  stat3: {
    number: String(defaultStats[2]?.number ?? 6),
    suffix: defaultStats[2]?.suffix ?? "+",
    label: defaultStats[2]?.label ?? "Major Categories",
  },
  stat4: {
    number: String(defaultStats[3]?.number ?? 3),
    suffix: defaultStats[3]?.suffix ?? "",
    label: defaultStats[3]?.label ?? "Branches in Kerala",
  },
  stat5: {
    number: String(defaultStats[4]?.number ?? 1000),
    suffix: defaultStats[4]?.suffix ?? "+",
    label: defaultStats[4]?.label ?? "Orders Delivered",
  },
  stat6: {
    number: String(defaultStats[5]?.number ?? 100),
    suffix: defaultStats[5]?.suffix ?? "%",
    label: defaultStats[5]?.label ?? "Customer Satisfaction",
  },
});

/* ─────────────── Page ─────────────── */

export default function AdminStats() {
  const supabase = createClient();

  /* ── Market & Revenue state ── */
  const [marketForm, setMarketForm] = useState<MarketForm>({
    nse_label: defaultMarketStats.market.nse.label,
    nse_value: defaultMarketStats.market.nse.value,
    bse_label: defaultMarketStats.market.bse.label,
    bse_value: defaultMarketStats.market.bse.value,
    revenue_label: defaultMarketStats.revenue.label,
    revenue_value: defaultMarketStats.revenue.value,
  });
  const [marketSettingsId, setMarketSettingsId] = useState<string | null>(null);
  const [isMarketSaving, setIsMarketSaving] = useState(false);
  const [marketError, setMarketError] = useState<string | null>(null);
  const [marketSuccess, setMarketSuccess] = useState(false);

  /* ── Company Stats state ── */
  const [companyForm, setCompanyForm] = useState<CompanyStatsForm>(
    defaultCompanyForm()
  );
  const [companyStatsId, setCompanyStatsId] = useState<string | null>(null);
  const [isCompanySaving, setIsCompanySaving] = useState(false);
  const [companyError, setCompanyError] = useState<string | null>(null);
  const [companySuccess, setCompanySuccess] = useState(false);

  const [isLoading, setIsLoading] = useState(true);

  /* ── Fetch both tables ── */
  useEffect(() => {
    async function fetchAll() {
      setIsLoading(true);
      try {
        /* Market stats (contact_settings) */
        const { data: cs } = await supabase
          .from("contact_settings")
          .select("*")
          .limit(1)
          .maybeSingle();

        if (cs) {
          setMarketSettingsId(cs.id);
          setMarketForm({
            nse_label: cs.nse_label || defaultMarketStats.market.nse.label,
            nse_value: cs.nse_value || defaultMarketStats.market.nse.value,
            bse_label: cs.bse_label || defaultMarketStats.market.bse.label,
            bse_value: cs.bse_value || defaultMarketStats.market.bse.value,
            revenue_label: cs.revenue_label || defaultMarketStats.revenue.label,
            revenue_value: cs.revenue_value || defaultMarketStats.revenue.value,
          });
        }

        /* Company stats */
        const { data: cst } = await supabase
          .from("company_stats")
          .select("*")
          .limit(1)
          .maybeSingle();

        if (cst) {
          setCompanyStatsId(cst.id);
          setCompanyForm({
            stat1: { number: String(cst.stat1_number), suffix: cst.stat1_suffix, label: cst.stat1_label },
            stat2: { number: String(cst.stat2_number), suffix: cst.stat2_suffix, label: cst.stat2_label },
            stat3: { number: String(cst.stat3_number), suffix: cst.stat3_suffix, label: cst.stat3_label },
            stat4: { number: String(cst.stat4_number), suffix: cst.stat4_suffix, label: cst.stat4_label },
            stat5: { number: String(cst.stat5_number), suffix: cst.stat5_suffix, label: cst.stat5_label },
            stat6: { number: String(cst.stat6_number), suffix: cst.stat6_suffix, label: cst.stat6_label },
          });
        }
      } catch (err) {
        console.error("Fetch stats error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Market handlers ── */
  const handleMarketChange = (field: keyof MarketForm, value: string) => {
    setMarketForm((prev) => ({ ...prev, [field]: value }));
    setMarketSuccess(false);
    setMarketError(null);
  };

  const handleMarketSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsMarketSaving(true);
    setMarketError(null);
    setMarketSuccess(false);

    try {
      const payload = { ...marketForm, updated_at: new Date().toISOString() };

      if (marketSettingsId) {
        const { error } = await supabase
          .from("contact_settings")
          .update(payload)
          .eq("id", marketSettingsId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("contact_settings")
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        if (data) setMarketSettingsId(data.id);
      }
      setMarketSuccess(true);
    } catch (err: unknown) {
      setMarketError(err instanceof Error ? err.message : "Failed to save market stats.");
    } finally {
      setIsMarketSaving(false);
    }
  };

  /* ── Company Stats handlers ── */
  const handleCompanyChange = (
    key: keyof CompanyStatsForm,
    field: keyof StatField,
    value: string
  ) => {
    setCompanyForm((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value },
    }));
    setCompanySuccess(false);
    setCompanyError(null);
  };

  const handleCompanySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsCompanySaving(true);
    setCompanyError(null);
    setCompanySuccess(false);

    try {
      const payload = {
        stat1_number: parseInt(companyForm.stat1.number) || 0,
        stat1_suffix: companyForm.stat1.suffix,
        stat1_label:  companyForm.stat1.label,
        stat2_number: parseInt(companyForm.stat2.number) || 0,
        stat2_suffix: companyForm.stat2.suffix,
        stat2_label:  companyForm.stat2.label,
        stat3_number: parseInt(companyForm.stat3.number) || 0,
        stat3_suffix: companyForm.stat3.suffix,
        stat3_label:  companyForm.stat3.label,
        stat4_number: parseInt(companyForm.stat4.number) || 0,
        stat4_suffix: companyForm.stat4.suffix,
        stat4_label:  companyForm.stat4.label,
        stat5_number: parseInt(companyForm.stat5.number) || 0,
        stat5_suffix: companyForm.stat5.suffix,
        stat5_label:  companyForm.stat5.label,
        stat6_number: parseInt(companyForm.stat6.number) || 0,
        stat6_suffix: companyForm.stat6.suffix,
        stat6_label:  companyForm.stat6.label,
        updated_at: new Date().toISOString(),
      };

      if (companyStatsId) {
        const { error } = await supabase
          .from("company_stats")
          .update(payload)
          .eq("id", companyStatsId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("company_stats")
          .insert({ ...payload, is_singleton: true })
          .select()
          .single();
        if (error) throw error;
        if (data) setCompanyStatsId(data.id);
      }
      setCompanySuccess(true);
    } catch (err: unknown) {
      setCompanyError(err instanceof Error ? err.message : "Failed to save company stats.");
    } finally {
      setIsCompanySaving(false);
    }
  };

  const STAT_KEYS = ["stat1", "stat2", "stat3", "stat4", "stat5", "stat6"] as const;

  /* ─────────────── Render ─────────────── */

  return (
    <AdminLayout title="Stats Management">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Stats Management</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage the company achievement stats shown on the home page, as well as stock market and revenue figures.
        </p>
      </div>

      {isLoading ? (
        <div className="flex h-[50vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : (
        <div className="space-y-12">

          {/* ══════════════════════════════════════════
              SECTION 1 – Company Achievement Stats
          ══════════════════════════════════════════ */}
          <section>
            <div className="mb-5 flex items-center gap-3">
              <BarChart3 className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold text-white">Company Achievement Stats</h2>
            </div>
            <p className="mb-6 text-xs text-zinc-500">
              These 6 stats appear in the red banner strip on the home page
              (Years of Experience, Customers, Categories, Branches, Orders, Satisfaction).
            </p>

            <form onSubmit={handleCompanySubmit} className="space-y-6 max-w-5xl">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {STAT_KEYS.map((key, idx) => {
                  const field = companyForm[key];
                  return (
                    <div
                      key={key}
                      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-lg shadow-black/20 space-y-4"
                    >
                      {/* Card header */}
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                          Stat {idx + 1}
                        </span>
                        <span className="rounded-full bg-zinc-900 px-3 py-0.5 text-xs font-mono font-bold text-white">
                          {field.number || "0"}{field.suffix}
                        </span>
                      </div>

                      {/* Number */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Number</label>
                        <input
                          type="number"
                          min={0}
                          required
                          value={field.number}
                          onChange={(e) => handleCompanyChange(key, "number", e.target.value)}
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-500 transition"
                        />
                      </div>

                      {/* Suffix */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
                          Suffix&nbsp;<span className="font-normal text-zinc-600">(e.g. +, %, or leave blank)</span>
                        </label>
                        <input
                          type="text"
                          value={field.suffix}
                          onChange={(e) => handleCompanyChange(key, "suffix", e.target.value)}
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500 transition"
                        />
                      </div>

                      {/* Label */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Label</label>
                        <input
                          type="text"
                          required
                          value={field.label}
                          onChange={(e) => handleCompanyChange(key, "label", e.target.value)}
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500 transition"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {companyError && (
                <div className="rounded-xl border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm font-medium text-red-400">
                  {companyError}
                </div>
              )}
              {companySuccess && (
                <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 px-4 py-3 text-sm font-medium text-emerald-400">
                  Company stats updated successfully! ✓
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isCompanySaving}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400 disabled:opacity-50"
                >
                  {isCompanySaving ? (
                    <><Loader2 className="h-4 w-4 animate-spin" />Saving…</>
                  ) : (
                    <><Save className="h-4 w-4" />Save Company Stats</>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* Divider */}
          <hr className="border-zinc-800" />

          {/* ══════════════════════════════════════════
              SECTION 2 – Market & Revenue Stats
          ══════════════════════════════════════════ */}
          <section>
            <div className="mb-5 flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold text-white">Market &amp; Revenue Stats</h2>
            </div>
            <p className="mb-6 text-xs text-zinc-500">
              Update stock market figures (NSE, BSE) and financial gross revenue shown on the home page.
            </p>

            <form onSubmit={handleMarketSubmit} className="space-y-6 max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* NSE */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-500">NSE Stock Card</span>
                    <TrendingUp className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Card Label</label>
                    <input type="text" required value={marketForm.nse_label}
                      onChange={(e) => handleMarketChange("nse_label", e.target.value)}
                      placeholder="e.g. NSE"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Stock Value / Figure</label>
                    <input type="text" required value={marketForm.nse_value}
                      onChange={(e) => handleMarketChange("nse_value", e.target.value)}
                      placeholder="e.g. Rs. 1,118.40"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-500" />
                  </div>
                </div>

                {/* BSE */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-500">BSE Stock Card</span>
                    <TrendingUp className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Card Label</label>
                    <input type="text" required value={marketForm.bse_label}
                      onChange={(e) => handleMarketChange("bse_label", e.target.value)}
                      placeholder="e.g. BSE"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Stock Value / Figure</label>
                    <input type="text" required value={marketForm.bse_value}
                      onChange={(e) => handleMarketChange("bse_value", e.target.value)}
                      placeholder="e.g. Rs. 1,117.10"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-500" />
                  </div>
                </div>

                {/* Revenue */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-500">Revenue Card</span>
                    <DollarSign className="h-4 w-4 text-red-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Revenue Label</label>
                    <input type="text" required value={marketForm.revenue_label}
                      onChange={(e) => handleMarketChange("revenue_label", e.target.value)}
                      placeholder="e.g. Gross Revenue in FY26"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-red-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Revenue Figure</label>
                    <input type="text" required value={marketForm.revenue_value}
                      onChange={(e) => handleMarketChange("revenue_value", e.target.value)}
                      placeholder="e.g. Rs. 58,044 CR"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-red-500 outline-none focus:border-red-500" />
                  </div>
                </div>
              </div>

              {marketError && (
                <div className="rounded-xl border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm font-medium text-red-400">
                  {marketError}
                </div>
              )}
              {marketSuccess && (
                <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 px-4 py-3 text-sm font-medium text-emerald-400">
                  Market and Revenue statistics updated successfully! ✓
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={isMarketSaving}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400 disabled:opacity-50"
                >
                  {isMarketSaving ? (
                    <><Loader2 className="h-4 w-4 animate-spin" />Saving Changes…</>
                  ) : (
                    <><Save className="h-4 w-4" />Save Market &amp; Revenue Stats</>
                  )}
                </button>
              </div>
            </form>
          </section>

        </div>
      )}
    </AdminLayout>
  );
}

