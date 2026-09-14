import type { Metadata } from "next";
import ContactPage from "@/components/contact/contact";

export const metadata: Metadata = {
  title: "Contact Us & Branches | Prosteels Kerala",
  description:
    "Contact Prosteels across our 3 regional branch locations in Chattipparamba, Vengara, and Nellyoli for premium steel, TMT bars, and building materials.",
};

export default function Page() {
  return <ContactPage />;
}