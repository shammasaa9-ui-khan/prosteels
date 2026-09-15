/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import ImageUpload from "./ImageUpload";
import MultiImageUpload from "./MultiImageUpload";
import { Product } from "@/types/database";

interface ProductFormProps {
  initialData?: Product | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export default function ProductForm({
  initialData,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [brand, setBrand] = useState(initialData?.brand || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [imageUrl, setImageUrl] = useState(initialData?.image_url || "");
  const [displayOrder, setDisplayOrder] = useState(
    initialData?.display_order !== undefined ? initialData.display_order : 0
  );
  const [isActive, setIsActive] = useState(
    initialData?.is_active !== undefined ? initialData.is_active : true
  );

  const [brandDescription, setBrandDescription] = useState(initialData?.brand_description || "");
  const [brandLogos, setBrandLogos] = useState<string[]>(initialData?.brand_logos || []);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSlugManual, setIsSlugManual] = useState(!!initialData);

  // Auto-generate slug from name if not manually edited
  useEffect(() => {
    if (!isSlugManual && !initialData) {
      const generatedSlug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanumeric chars
        .replace(/\s+/g, "-") // replace spaces with dashes
        .replace(/-+/g, "-"); // merge consecutive dashes
      setSlug(generatedSlug);
    }
  }, [name, isSlugManual, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Product Name is required.");
      return;
    }

    if (!slug.trim()) {
      setError("Slug is required.");
      return;
    }

    if (!imageUrl) {
      setError("Product image is required.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const payload: Record<string, any> = {
        name: name.trim(),
        slug: slug.trim(),
        brand: brand.trim() || null,
        category: category.trim() || null,
        description: description.trim() || null,
        image_url: imageUrl,
        display_order: Number(displayOrder),
        is_active: isActive,
      };

      if (brandDescription.trim()) {
        payload.brand_description = brandDescription.trim();
      }

      if (brandLogos && brandLogos.length > 0) {
        payload.brand_logos = brandLogos;
      }

      await onSubmit(payload);
    } catch (err: any) {
      const errorMsg =
        err?.message ||
        err?.details ||
        err?.hint ||
        (typeof err === "string" ? err : "Failed to save product.");
      console.error("Product Form Submit Error:", errorMsg, err);
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-800">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          {initialData ? "Edit Product" : "Add Product"}
        </h3>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-lg text-sm text-red-600 dark:text-red-400 font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              placeholder="e.g. Cements / TMT Bars"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1 flex items-center justify-between">
              <span>Slug *</span>
              <button
                type="button"
                onClick={() => setIsSlugManual(true)}
                className="text-xs text-amber-600 dark:text-amber-500 hover:underline"
              >
                Edit Manually
              </button>
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setIsSlugManual(true);
                setSlug(e.target.value);
              }}
              className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              placeholder="e.g. cements"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                placeholder="e.g. Structural Steel"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Brand Name
              </label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                placeholder="e.g. UltraTech / TATA"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Main Product Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              placeholder="Explore our comprehensive collection of top-notch options..."
            />
          </div>

          {/* Top Brands Section Backend Option */}
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Top Brands Section Settings
            </h4>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Top Brands Overview Description
              </label>
              <textarea
                value={brandDescription}
                onChange={(e) => setBrandDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs"
                placeholder="e.g. Explore our premium collection of TMT bars from top brands like Vizag, Bharathi, Minar..."
              />
            </div>

            <MultiImageUpload
              value={brandLogos}
              onChange={setBrandLogos}
              bucket="product-images"
              label="Upload Top Brand Logos (Direct Upload)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                className="w-full px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                min="0"
                required
              />
            </div>

            <div className="flex items-center h-full pt-6">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded border-zinc-300 text-amber-500 focus:ring-amber-500 h-4.5 w-4.5"
                />
                <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  Active (Show on Site)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Image Upload Preview */}
        <div className="flex flex-col justify-start">
          <ImageUpload
            value={imageUrl}
            onChange={setImageUrl}
            bucket="product-images"
            label="Product Image *"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-150 dark:border-zinc-800">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="px-4 py-2 border border-zinc-300 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-950 transition disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 px-5 py-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-black font-semibold rounded-lg text-sm transition shadow-md shadow-amber-500/10 disabled:opacity-50"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {initialData ? "Save Changes" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
