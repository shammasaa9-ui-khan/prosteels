"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Loader2,
  Wrench,
  MessageSquare,
  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ContactSettings } from "@/types/database";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function ContactPage() {
  const [contact, setContact] = useState<ContactSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchContact() {
      try {
        const { data, error } = await supabase
          .from("contact_settings")
          .select("*")
          .limit(1)
          .maybeSingle();

        if (error) throw error;
        setContact(data);
      } catch (err) {
        console.error("Failed to load contact info:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchContact();
  }, [supabase]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
          <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">
            Loading Contact Info
          </p>
        </div>
      </div>
    );
  }

  // Formatting WhatsApp link if it's just a number
  const getWhatsAppHref = (wa: string) => {
    if (wa.startsWith("http")) return wa;
    // Remove non-numeric characters for wa.me link
    const cleanNum = wa.replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanNum}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col">
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Wrench className="w-6 h-6 text-amber-500" />
            <span className="font-extrabold text-xl tracking-wider text-white">
              PROSTEELS
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-300">
            <Link href="/" className="hover:text-amber-500 transition-colors">
              Home
            </Link>
            <Link href="/#products" className="hover:text-amber-500 transition-colors">
              Products
            </Link>
            <Link href="/contact" className="text-amber-500 hover:text-amber-400 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="px-4 py-2 border border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-black rounded-lg text-sm font-semibold transition"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </header>

      {/* CONTENT BODY */}
      <main className="flex-1 py-16 md:py-24 bg-zinc-900 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Page Title */}
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Contact Our Sales Team
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Have a structural steel requirement or need custom dimensions? Get in touch with our sales representatives for pricing quotes and lead times.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
            {/* Left: Contact details cards */}
            <div className="space-y-6">
              <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 space-y-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-bold text-white pb-3 border-b border-zinc-900">
                  Business Directory
                </h2>

                <div className="space-y-4">
                  {/* Phone */}
                  {contact?.phone && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-zinc-900 border border-zinc-800 text-amber-500 rounded-xl">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Phone Hotline
                        </p>
                        <a
                          href={`tel:${contact.phone}`}
                          className="text-base font-bold text-white hover:text-amber-500 transition mt-0.5 inline-block"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp */}
                  {contact?.whatsapp && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-zinc-900 border border-zinc-800 text-emerald-500 rounded-xl">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          WhatsApp Chat
                        </p>
                        <a
                          href={getWhatsAppHref(contact.whatsapp)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-base font-bold text-white hover:text-emerald-500 transition mt-0.5 inline-block"
                        >
                          Message Us on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  {contact?.email && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-zinc-900 border border-zinc-800 text-amber-500 rounded-xl">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Email Address
                        </p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-base font-bold text-white hover:text-amber-500 transition mt-0.5 inline-block"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Address */}
                  {contact?.address && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-zinc-900 border border-zinc-800 text-amber-500 rounded-xl">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Corporate Headquarters
                        </p>
                        <p className="text-base font-medium text-white mt-0.5">
                          {contact.address}
                        </p>
                        {contact.map_url && (
                          <a
                            href={contact.map_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-amber-500 hover:text-amber-400 hover:underline"
                          >
                            Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Working hours & social links */}
            <div className="space-y-6">
              <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 space-y-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-bold text-white pb-3 border-b border-zinc-900">
                  Business Hours & Socials
                </h2>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 text-amber-500 rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Operating Hours
                    </p>
                    <p className="text-base font-bold text-white mt-0.5">
                      {contact?.working_hours || "Mon - Fri: 8:00 AM - 5:00 PM"}
                    </p>
                    <p className="text-xs text-zinc-550 mt-1">
                      Weekend service available by special appointment scheduling only.
                    </p>
                  </div>
                </div>

                {/* Social media connections */}
                <div className="space-y-4 pt-4 border-t border-zinc-900">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Follow Us Online
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {contact?.instagram_url && (
                      <a
                        href={contact.instagram_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
                      >
                        <InstagramIcon className="w-4.5 h-4.5 text-amber-500" />
                        <span className="text-sm font-semibold">Instagram</span>
                      </a>
                    )}
                    {contact?.facebook_url && (
                      <a
                        href={contact.facebook_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
                      >
                        <FacebookIcon className="w-4.5 h-4.5 text-amber-500" />
                        <span className="text-sm font-semibold">Facebook</span>
                      </a>
                    )}
                    {contact?.youtube_url && (
                      <a
                        href={contact.youtube_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
                      >
                        <YoutubeIcon className="w-4.5 h-4.5 text-amber-500" />
                        <span className="text-sm font-semibold">YouTube</span>
                      </a>
                    )}
                    {contact?.linkedin_url && (
                      <a
                        href={contact.linkedin_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
                      >
                        <LinkedinIcon className="w-4.5 h-4.5 text-amber-500" />
                        <span className="text-sm font-semibold">LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="mt-auto bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-xs text-zinc-550 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Prosteels. All rights reserved.</p>
          <Link href="/admin/login" className="hover:text-amber-500 transition-colors">
            Admin Portal
          </Link>
        </div>
      </footer>
    </div>
  );
}
