/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Upload, X, ImageIcon, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  bucket: "hero-images" | "product-images";
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  bucket,
  label = "Upload Image",
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  // Helper to extract file path/name from public URL to delete from storage
  const getPathFromUrl = (url: string, bucketName: string) => {
    try {
      const parts = url.split(`/public/${bucketName}/`);
      return parts.length > 1 ? decodeURIComponent(parts[1]) : null;
    } catch {
      return null;
    }
  };

  const handleUpload = async (file: File) => {
    // 1. Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Only JPG, JPEG, PNG, and WEBP formats are allowed.");
      return;
    }

    // 2. Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("File size must be under 5MB.");
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      // 3. Keep track of the old image URL to delete later if replacement is successful
      const oldImageUrl = value;

      // 4. Create unique filename
      const fileExt = file.name.split(".").pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `${fileName}`;

      // 5. Upload new file to Supabase storage
      const { data, error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // 6. Get public URL
      const { data: publicUrlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      const newImageUrl = publicUrlData.publicUrl;

      // 7. Update parent form state with the new URL
      onChange(newImageUrl);

      // 8. Delete the old image file if there was one
      if (oldImageUrl) {
        const oldPath = getPathFromUrl(oldImageUrl, bucket);
        if (oldPath) {
          // Delete asynchronously, don't block user flow
          supabase.storage.from(bucket).remove([oldPath]);
        }
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      setError(err.message || "An error occurred during file upload.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleUpload(e.target.files[0]);
    }
  };

  const handleRemove = async () => {
    if (!value) return;

    setError(null);
    const oldImageUrl = value;
    onChange("");

    // Try to delete from storage
    const oldPath = getPathFromUrl(oldImageUrl, bucket);
    if (oldPath) {
      try {
        await supabase.storage.from(bucket).remove([oldPath]);
      } catch (err) {
        console.error("Failed to delete image from storage:", err);
      }
    }
  };

  const triggerInputClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">
        {label}
      </label>

      {value ? (
        <div className="relative group rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 aspect-video w-full max-w-md">
          <Image
            src={value}
            alt="Uploaded preview"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={triggerInputClick}
              className="p-2 bg-white text-zinc-900 rounded-full hover:bg-zinc-100 transition"
              title="Replace image"
            >
              <Upload className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
              title="Delete image"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={triggerInputClick}
          className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-xl p-8 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-950 hover:border-zinc-400 dark:hover:border-zinc-700 transition aspect-video w-full max-w-md text-zinc-500"
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600 dark:text-indigo-400" />
              <p className="text-sm font-medium">Uploading image...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-full">
                <ImageIcon className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                Click to upload
              </p>
              <p className="text-xs text-zinc-400">
                JPG, PNG, or WEBP (Max 5MB)
              </p>
            </div>
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        disabled={isUploading}
        className="hidden"
      />
    </div>
  );
}
