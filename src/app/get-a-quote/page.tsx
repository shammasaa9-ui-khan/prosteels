import React from "react";
import GetAQuoteForm from "@/components/quote/GetAQuoteForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PROSTEELS | Get a Building Materials Quote Malappuram",
  description:
    "Request direct quotes for TMT steel bars, roofing sheets, GI/GP pipes, and structural steel from PROSTEELS branches in Chattipparamba, Vengara, and Nelloli.",
  alternates: {
    canonical: "https://PROSTEELS.in/get-a-quote",
  },
  openGraph: {
    title: "Get a Building Materials Quote | PROSTEELS Malappuram",
    description:
      "Instant inquiry and custom pricing for steel bars, roofing sheets, and pipes across Malappuram.",
    url: "https://PROSTEELS.in/get-a-quote",
    siteName: "PROSTEELS",
    type: "website",
  },
};

export default function GetAQuotePage() {
  return (
    <main className="min-h-screen bg-black">
      <GetAQuoteForm />
    </main>
  );
}

