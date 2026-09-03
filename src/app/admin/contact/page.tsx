"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import ContactForm from "@/components/admin/ContactForm";
import { createClient } from "@/lib/supabase/client";
import { ContactSettings } from "@/types/database";

const SINGLETON_ID = "d1a0e10e-8f2c-47b8-86d7-83214470bc90";

export default function AdminContact() {
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchSettings() {
      setIsLoading(true);
      setError(null);
      try {
        const { data, error: fetchError } = await supabase
          .from("contact_settings")
          .select("*")
          .eq("id", SINGLETON_ID)
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (data) {
          setSettings(data);
        } else {
          // If no row exists (e.g. database seed ran differently or table is clean),
          // set default empty state. Form will insert it on submit.
          setSettings({
            id: SINGLETON_ID,
            phone: "",
            whatsapp: "",
            email: "",
            address: "",
            map_url: "",
            working_hours: "",
            description: "",
            instagram_url: "",
            facebook_url: "",
            youtube_url: "",
            linkedin_url: "",
            updated_at: new Date().toISOString(),
          });
        }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("Fetch contact settings error:", err);
        setError(err.message || "Failed to load contact settings.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchSettings();
  }, [supabase]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (updatedData: any) => {
    const payload = {
      id: SINGLETON_ID,
      is_singleton: true,
      ...updatedData,
    };

    const { error: saveError } = await supabase
      .from("contact_settings")
      .upsert(payload, { onConflict: "id" });

    if (saveError) throw saveError;

    // Refresh state local data
    setSettings((prev) => (prev ? { ...prev, ...updatedData } : null));
  };

  return (
    <AdminLayout title="Contact Settings">
      {isLoading ? (
        <div className="flex h-[50vh] items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl text-red-650 dark:text-red-400 font-medium">
          {error}
        </div>
      ) : settings ? (
        <ContactForm initialData={settings} onSubmit={handleSubmit} />
      ) : null}
    </AdminLayout>
  );
}
