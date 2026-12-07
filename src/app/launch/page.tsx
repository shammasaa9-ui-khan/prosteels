import type { Metadata } from "next";
import WebLonge from "@/components/launch/WebLonge";

export const metadata: Metadata = {
  title: "Official Website Launch | PROSTEELS",
  description:
    "PROSTEELS Official Website Launch — Building Materials & Steel Supplier in Malappuram, Kerala.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function LaunchPage() {
  return <WebLonge redirectTo="/" durationMs={6000} />;
}

