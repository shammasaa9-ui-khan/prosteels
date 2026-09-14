"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { companyStats } from "@/Data/companyStats";
import { createClient } from "@/lib/supabase/client";

export default function CompanyStats() {
  const [stats, setStats] = useState({
    nseLabel: companyStats.market.nse.label,
    nseValue: companyStats.market.nse.value,
    bseLabel: companyStats.market.bse.label,
    bseValue: companyStats.market.bse.value,
    revenueLabel: companyStats.revenue.label,
    revenueValue: companyStats.revenue.value,
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("contact_settings")
          .select("nse_label, nse_value, bse_label, bse_value, revenue_label, revenue_value")
          .single();

        if (!error && data) {
          setStats((prev) => ({
            nseLabel: data.nse_label || prev.nseLabel,
            nseValue: data.nse_value || prev.nseValue,
            bseLabel: data.bse_label || prev.bseLabel,
            bseValue: data.bse_value || prev.bseValue,
            revenueLabel: data.revenue_label || prev.revenueLabel,
            revenueValue: data.revenue_value || prev.revenueValue,
          }));
        }
      } catch (err) {
        console.error("Error fetching market stats:", err);
      }
    }

    fetchStats();
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] px-5 py-4 md:py-6 md:px-10 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">

        {/* ================= NSE ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            relative
            min-h-[200px]
            overflow-hidden
            rounded-xl
            border
            border-black/10
            bg-white
            px-8
            py-8
            shadow-sm
          "
        >
          <p className="text-2xl font-medium text-[#111111]">
            {stats.nseLabel}
          </p>

          <p className="mt-5 text-4xl font-medium tracking-tight text-[#111111] md:text-5xl">
            {stats.nseValue}
          </p>
        </motion.div>

        {/* ================= BSE ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          className="
            relative
            min-h-[200px]
            overflow-hidden
            rounded-xl
            border
            border-black/10
            bg-white
            px-8
            py-8
            shadow-sm
          "
        >
          <p className="text-2xl font-medium text-[#111111]">
            {stats.bseLabel}
          </p>

          <p className="mt-5 text-4xl font-medium tracking-tight text-[#111111] md:text-5xl">
            {stats.bseValue}
          </p>
        </motion.div>

        {/* ================= REVENUE ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
          className="
            group
            relative
            min-h-[200px]
            overflow-hidden
            rounded-xl
            border
            border-black/10
            bg-white
            px-8
            py-8
            shadow-sm
          "
        >
          {/* ================= AREA GRAPH ================= */}
          <div
            className="
              pointer-events-none
              absolute
              bottom-0
              left-0
              h-[125px]
              w-full
              opacity-[0.10]
            "
          >
            <svg
              viewBox="0 0 600 160"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              {/* Filled Graph */}
              <path
                d="
                  M0 130
                  L35 105
                  L70 125
                  L105 95
                  L140 112
                  L175 72
                  L210 98
                  L245 80
                  L280 90
                  L315 45
                  L350 72
                  L385 55
                  L420 82
                  L455 35
                  L490 65
                  L525 25
                  L560 48
                  L600 15
                  L600 160
                  L0 160
                  Z
                "
                fill="currentColor"
                className="text-[#ed1c24]"
              />

              {/* Graph Line */}
              <path
                d="
                  M0 130
                  L35 105
                  L70 125
                  L105 95
                  L140 112
                  L175 72
                  L210 98
                  L245 80
                  L280 90
                  L315 45
                  L350 72
                  L385 55
                  L420 82
                  L455 35
                  L490 65
                  L525 25
                  L560 48
                  L600 15
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-[#ed1c24]"
              />
            </svg>
          </div>

          {/* ================= REVENUE CONTENT ================= */}
          <div className="relative z-10">
            <p className="text-2xl font-medium text-[#111111]">
              {stats.revenueLabel}
            </p>

            <p className="mt-5 text-4xl font-medium tracking-tight text-[#ed1c24] md:text-5xl">
              {stats.revenueValue}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}