/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, Eye, EyeOff, Loader2, RefreshCw } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import HeroForm from "@/components/admin/HeroForm";
import { createClient } from "@/lib/supabase/client";
import { HeroSlide } from "@/types/database";

export default function AdminHero() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form toggles
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);

  const supabase = createClient();

  const fetchSlides = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("hero_slides")
        .select("*")
        .order("display_order", { ascending: true });

      if (fetchError) throw fetchError;
      setSlides(data || []);
    } catch (err: any) {
      console.error("Fetch slides error:", err);
      setError(err.message || "Failed to load hero slides.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const handleFormSubmit = async (formData: any) => {
    try {
      if (editingSlide) {
        // UPDATE
        const { error: updateError } = await supabase
          .from("hero_slides")
          .update(formData)
          .eq("id", editingSlide.id);

        if (updateError) {
          if (
            updateError.message?.includes("mobile_image_url") ||
            (updateError.code === "PGRST204" && formData.mobile_image_url)
          ) {
            throw new Error(
              "Your Supabase table 'hero_slides' is missing the 'mobile_image_url' column. Please run this SQL in Supabase SQL Editor: ALTER TABLE public.hero_slides ADD COLUMN IF NOT EXISTS mobile_image_url TEXT;"
            );
          }
          throw updateError;
        }
        setSuccess("Slide updated successfully!");
      } else {
        // INSERT
        const { error: insertError } = await supabase
          .from("hero_slides")
          .insert([formData]);

        if (insertError) {
          if (
            insertError.message?.includes("mobile_image_url") ||
            (insertError.code === "PGRST204" && formData.mobile_image_url)
          ) {
            throw new Error(
              "Your Supabase table 'hero_slides' is missing the 'mobile_image_url' column. Please run this SQL in Supabase SQL Editor: ALTER TABLE public.hero_slides ADD COLUMN IF NOT EXISTS mobile_image_url TEXT;"
            );
          }
          throw insertError;
        }
        setSuccess("Slide created successfully!");
      }

      setIsFormOpen(false);
      setEditingSlide(null);
      fetchSlides();

      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      throw err;
    }
  };

  const handleToggleActive = async (slide: HeroSlide) => {
    try {
      const { error: toggleError } = await supabase
        .from("hero_slides")
        .update({ is_active: !slide.is_active })
        .eq("id", slide.id);

      if (toggleError) throw toggleError;
      
      // Update state locally
      setSlides(
        slides.map((s) =>
          s.id === slide.id ? { ...s, is_active: !s.is_active } : s
        )
      );
      setSuccess(`Slide ${!slide.is_active ? "activated" : "deactivated"} successfully.`);
      setTimeout(() => setSuccess(null), 2000);
    } catch (err: any) {
      console.error("Toggle error:", err);
      setError(err.message || "Failed to update slide status.");
    }
  };

  const handleDelete = async (slide: HeroSlide) => {
    if (!window.confirm("Are you sure you want to delete this slide? This will permanently delete the slide database record and image.")) {
      return;
    }

    try {
      // 1. Delete slide record from DB
      const { error: deleteError } = await supabase
        .from("hero_slides")
        .delete()
        .eq("id", slide.id);

      if (deleteError) throw deleteError;

      // 2. Extract image path to delete from Supabase storage
      try {
        const parts = slide.image_url.split(`/public/hero-images/`);
        const imagePath = parts.length > 1 ? decodeURIComponent(parts[1]) : null;
        if (imagePath) {
          await supabase.storage.from("hero-images").remove([imagePath]);
        }
      } catch (storageErr) {
        console.error("Failed to delete slide image file from storage:", storageErr);
      }

      setSuccess("Slide deleted successfully.");
      fetchSlides();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      console.error("Delete slide error:", err);
      setError(err.message || "Failed to delete hero slide.");
    }
  };

  const handleEditClick = (slide: HeroSlide) => {
    setEditingSlide(slide);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setEditingSlide(null);
    setIsFormOpen(true);
  };

  return (
    <AdminLayout title="Hero Slides">
      {/* Header operations bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">
            Configure the homepage hero slider slides. Fetch order is sorted by Display Order ascending.
          </p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleAddClick}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-black font-semibold rounded-lg text-sm transition shadow-md shadow-amber-500/10 cursor-pointer self-start"
          >
            <Plus className="w-5 h-5" />
            Add Slide
          </button>
        )}
      </div>

      {/* Notifications */}
      {success && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/50 rounded-lg text-sm text-emerald-600 dark:text-emerald-400 font-medium">
          {success}
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg text-sm text-red-650 dark:text-red-400 font-medium">
          {error}
        </div>
      )}

      {/* Slide Edit/Create Form View */}
      {isFormOpen ? (
        <HeroForm
          initialData={editingSlide}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingSlide(null);
          }}
        />
      ) : (
        /* Slides list table */
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs">
          {isLoading ? (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
            </div>
          ) : slides.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-zinc-400">
              <p className="text-base font-semibold">No slides configured</p>
              <p className="text-sm text-zinc-500 mt-1">
                Add your first hero slider image and content by clicking the Add Slide button.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    <th className="px-6 py-4 w-28">Image</th>
                    <th className="px-6 py-4">Slide Text Info</th>
                    <th className="px-6 py-4 w-32 text-center">Display Order</th>
                    <th className="px-6 py-4 w-32 text-center">Status</th>
                    <th className="px-6 py-4 w-32 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                  {slides.map((slide) => (
                    <tr
                      key={slide.id}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-950/20 transition-colors"
                    >
                      {/* Image Thumbnail */}
                      <td className="px-6 py-4">
                        <div className="relative rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 aspect-video w-20">
                          <Image
                            src={slide.image_url}
                            alt={slide.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                      </td>

                      {/* Titles & Texts */}
                      <td className="px-6 py-4 space-y-1">
                        <div className="font-bold text-zinc-900 dark:text-zinc-150">
                          {slide.title}
                        </div>
                        {slide.subtitle && (
                          <div className="text-xs text-zinc-500">{slide.subtitle}</div>
                        )}
                        {slide.button_text && (
                          <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-sm text-zinc-600 dark:text-zinc-400">
                            {slide.button_text} → {slide.button_link}
                          </span>
                        )}
                        {slide.mobile_image_url && (
                          <span className="inline-block mt-1 ml-2 text-[10px] font-bold px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-sm text-amber-500">
                            📱 Mobile Image
                          </span>
                        )}
                      </td>

                      {/* Display order */}
                      <td className="px-6 py-4 text-center font-semibold text-zinc-650 dark:text-zinc-400">
                        {slide.display_order}
                      </td>

                      {/* Status Toggle */}
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleToggleActive(slide)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer transition ${
                            slide.is_active
                              ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-250 dark:border-emerald-900/40 text-emerald-650 dark:text-emerald-455"
                              : "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-550 dark:text-zinc-400"
                          }`}
                        >
                          {slide.is_active ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              Active
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              Hidden
                            </>
                          )}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => handleEditClick(slide)}
                          className="inline-flex items-center p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-950 hover:text-amber-500 transition cursor-pointer text-zinc-600 dark:text-zinc-400"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(slide)}
                          className="inline-flex items-center p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-500 transition cursor-pointer text-zinc-600 dark:text-zinc-400"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}

