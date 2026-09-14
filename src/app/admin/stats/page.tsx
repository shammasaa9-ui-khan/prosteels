"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save, TrendingUp, DollarSign, Building2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { createClient } from "@/lib/supabase/client";
import { companyStats as defaultStats } from "@/Data/companyStats";

export default function AdminStats() {
  const [formData, setFormData] = useState({
    nse_label: defaultStats.market.nse.label,
    nse_value: defaultStats.market.nse.value,
    bse_label: defaultStats.market.bse.label,
    bse_value: defaultStats.market.bse.value,
    revenue_label: defaultStats.revenue.label,
    revenue_value: defaultStats.revenue.value,
  });

  const [settingsId, setSettingsId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    async function fetchStats() {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: fetchError } = await supabase
          .from("contact_settings")
          .select("*")
          .limit(1)
          .maybeSingle();

        if (fetchError) {
          throw fetchError;
        }

        if (data) {
          setSettingsId(data.id);
          setFormData({
            nse_label: data.nse_label || defaultStats.market.nse.label,
            nse_value: data.nse_value || defaultStats.market.nse.value,
            bse_label: data.bse_label || defaultStats.market.bse.label,
            bse_value: data.bse_value || defaultStats.market.bse.value,
            revenue_label: data.revenue_label || defaultStats.revenue.label,
            revenue_value: data.revenue_value || defaultStats.revenue.value,
          });
        }
      } catch (err: unknown) {
        console.error("Fetch stats settings error:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load stats settings."
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchStats();
  }, [supabase]);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setSuccess(false);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const payload = {
        nse_label: formData.nse_label,
        nse_value: formData.nse_value,
        bse_label: formData.bse_label,
        bse_value: formData.bse_value,
        revenue_label: formData.revenue_label,
        revenue_value: formData.revenue_value,
        updated_at: new Date().toISOString(),
      };

      if (settingsId) {
        const { error: updateError } = await supabase
          .from("contact_settings")
          .update(payload)
          .eq("id", settingsId);

        if (updateError) throw updateError;
      } else {
        const { data: newRow, error: insertError } = await supabase
          .from("contact_settings")
          .insert(payload)
          .select()
          .single();

        if (insertError) throw insertError;
        if (newRow) setSettingsId(newRow.id);
      }

      setSuccess(true);
    } catch (err: unknown) {
      console.error("Save stats error:", err);
      const message =
        err && typeof err === "object" && "message" in err
          ? String(err.message)
          : err instanceof Error
          ? err.message
          : "Failed to save stats settings.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AdminLayout title="Market & Revenue Stats">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Market &amp; Revenue Stats</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Update stock market figures (NSE, BSE) and financial gross revenue shown on the home page.
        </p>
      </div>

      {isLoading ? (
        <div className="flex h-[50vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
          {/* CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* NSE CARD */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  NSE Stock Card
                </span>
                <TrendingUp className="h-4 w-4 text-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Card Label
                </label>
                <input
                  type="text"
                  required
                  value={formData.nse_label}
                  onChange={(e) => handleChange("nse_label", e.target.value)}
                  placeholder="e.g. NSE"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Stock Value / Figure
                </label>
                <input
                  type="text"
                  required
                  value={formData.nse_value}
                  onChange={(e) => handleChange("nse_value", e.target.value)}
                  placeholder="e.g. Rs. 1,118.40"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* BSE CARD */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  BSE Stock Card
                </span>
                <TrendingUp className="h-4 w-4 text-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Card Label
                </label>
                <input
                  type="text"
                  required
                  value={formData.bse_label}
                  onChange={(e) => handleChange("bse_label", e.target.value)}
                  placeholder="e.g. BSE"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Stock Value / Figure
                </label>
                <input
                  type="text"
                  required
                  value={formData.bse_value}
                  onChange={(e) => handleChange("bse_value", e.target.value)}
                  placeholder="e.g. Rs. 1,117.10"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* REVENUE CARD */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                  Revenue Card
                </span>
                <DollarSign className="h-4 w-4 text-red-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Revenue Label
                </label>
                <input
                  type="text"
                  required
                  value={formData.revenue_label}
                  onChange={(e) => handleChange("revenue_label", e.target.value)}
                  placeholder="e.g. Gross Revenue in FY26"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Revenue Figure
                </label>
                <input
                  type="text"
                  required
                  value={formData.revenue_value}
                  onChange={(e) => handleChange("revenue_value", e.target.value)}
                  placeholder="e.g. Rs. 58,044 CR"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-red-500 outline-none focus:border-red-500"
                />
              </div>
            </div>
          </div>

          {/* NOTIFICATIONS */}
          {error && (
            <div className="rounded-xl border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm font-medium text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 px-4 py-3 text-sm font-medium text-emerald-400">
              Market and Revenue statistics updated successfully!
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Market &amp; Revenue Stats
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
