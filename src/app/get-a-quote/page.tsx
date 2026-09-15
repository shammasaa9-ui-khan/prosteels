import React from "react";
import GetAQuoteForm from "@/front_Get a Quote/GetAQuoteForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote - Direct Branch Inquiry | Prosteels Kerala",
  description:
    "Request direct product quotes, material availability, and pricing from Prosteels branches in Chattipparamba, Vengara, and Nelloli.",
};

export default function GetAQuotePage() {
  return (
    <main className="min-h-screen bg-black">
      <GetAQuoteForm />
    </main>
  );
}
