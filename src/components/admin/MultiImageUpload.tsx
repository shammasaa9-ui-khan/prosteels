"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  Loader2,
  Plus,
  ImageIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { convertToWebP } from "@/lib/imageToWebp";

interface MultiImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  bucket: "hero-images" | "product-images";
  label?: string;
}

export default function MultiImageUpload({
  value = [],
  onChange,
  bucket,
  label = "Upload Brand Logos",
}: MultiImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const supabase = createClient();

  // ============================================================
  // GET STORAGE PATH FROM SUPABASE PUBLIC URL
  // ============================================================
  const getPathFromUrl = (
    url: string,
    bucketName: string
  ): string | null => {
    try {
      const marker = `/storage/v1/object/public/${bucketName}/`;

      const index = url.indexOf(marker);

      if (index === -1) {
        return null;
      }

      const path = url.substring(index + marker.length);

      return decodeURIComponent(path);
    } catch (err) {
      console.error("Failed to extract storage path:", err);
      return null;
    }
  };

  // ============================================================
  // UPLOAD MULTIPLE BRAND LOGOS
  // ============================================================
  const handleUploadFiles = async (files: FileList) => {
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/svg+xml",
    ];

    const maxSize = 5 * 1024 * 1024;

    setIsUploading(true);
    setError(null);

    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // --------------------------------------------------------
        // VALIDATE FILE TYPE
        // --------------------------------------------------------
        if (!validTypes.includes(file.type)) {
          setError(
            `"${file.name}" is an invalid format. Use JPG, PNG, WEBP, or SVG.`
          );

          continue;
        }

        // --------------------------------------------------------
        // VALIDATE FILE SIZE
        // --------------------------------------------------------
        if (file.size > maxSize) {
          setError(`"${file.name}" is over 5MB.`);

          continue;
        }

        // --------------------------------------------------------
        // CONVERT FILE TO WEBP
        // --------------------------------------------------------
        const webpFile = await convertToWebP(file);

        // --------------------------------------------------------
        // CREATE UNIQUE WEBP FILE NAME
        // --------------------------------------------------------
        const fileName = `brand-${crypto.randomUUID()}.webp`;

        // --------------------------------------------------------
        // STORAGE PATH
        // --------------------------------------------------------
        const filePath = `brands/${fileName}`;

        // --------------------------------------------------------
        // UPLOAD TO SUPABASE STORAGE
        // --------------------------------------------------------
        const { error: uploadError } = await supabase.storage
          .from(bucket)
          .upload(filePath, webpFile, {
            cacheControl: "3600",
            upsert: false,
            contentType: "image/webp",
          });

        if (uploadError) {
          console.error("Upload error:", uploadError);

          setError(
            `Failed to upload "${file.name}". ${uploadError.message}`
          );

          continue;
        }

        // --------------------------------------------------------
        // GET PUBLIC URL
        // --------------------------------------------------------
        const { data: publicUrlData } = supabase.storage
          .from(bucket)
          .getPublicUrl(filePath);

        if (publicUrlData?.publicUrl) {
          uploadedUrls.push(publicUrlData.publicUrl);
        }
      }

      // ----------------------------------------------------------
      // UPDATE FORM STATE
      // ----------------------------------------------------------
      if (uploadedUrls.length > 0) {
        onChange([...value, ...uploadedUrls]);
      }
    } catch (err) {
      console.error("Multi upload error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An error occurred during image upload.");
      }
    } finally {
      setIsUploading(false);

      // Allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // ============================================================
  // FILE INPUT CHANGE
  // ============================================================
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      void handleUploadFiles(e.target.files);
    }
  };

  // ============================================================
  // REMOVE BRAND LOGO
  // ============================================================
  const handleRemoveImage = async (indexToRemove: number) => {
    const imageUrl = value[indexToRemove];

    if (!imageUrl) {
      return;
    }

    setRemovingIndex(indexToRemove);
    setError(null);

    try {
      // ----------------------------------------------------------
      // GET ACTUAL STORAGE FILE PATH
      // ----------------------------------------------------------
      const filePath = getPathFromUrl(imageUrl, bucket);

      // ----------------------------------------------------------
      // REMOVE URL FROM FORM STATE
      // ----------------------------------------------------------
      const newUrls = value.filter(
        (_, index) => index !== indexToRemove
      );

      onChange(newUrls);

      // ----------------------------------------------------------
      // DELETE ACTUAL FILE FROM SUPABASE STORAGE
      // ----------------------------------------------------------
      if (filePath) {
        const { error: deleteError } = await supabase.storage
          .from(bucket)
          .remove([filePath]);

        if (deleteError) {
          console.error(
            "Failed to delete brand logo from storage:",
            deleteError
          );

          setError(
            "Logo removed from the list, but storage cleanup failed."
          );
        }
      }
    } catch (err) {
      console.error("Storage delete error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          "Something went wrong while deleting the logo."
        );
      }
    } finally {
      setRemovingIndex(null);
    }
  };

  // ============================================================
  // OPEN FILE SELECTOR
  // ============================================================
  const handleUploadClick = () => {
    if (isUploading || removingIndex !== null) {
      return;
    }

    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">

      {/* ====================================================== */}
      {/* LABEL */}
      {/* ====================================================== */}

      <label className="block text-xs font-bold uppercase tracking-wider text-amber-600">
        {label}
      </label>

      {/* ====================================================== */}
      {/* LOGO GRID */}
      {/* ====================================================== */}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">

        {/* ==================================================== */}
        {/* EXISTING BRAND LOGOS */}
        {/* ==================================================== */}

        {value.map((url, index) => (
          <div
            key={`${url}-${index}`}
            className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
          >

            {/* ------------------------------------------------ */}
            {/* BRAND LOGO */}
            {/* ------------------------------------------------ */}

            <Image
              src={url}
              alt={`Brand logo ${index + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain p-3"
            />

            {/* ------------------------------------------------ */}
            {/* REMOVE BUTTON */}
            {/* ------------------------------------------------ */}

            <button
              type="button"
              onClick={() => void handleRemoveImage(index)}
              disabled={
                isUploading || removingIndex !== null
              }
              className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow-md transition-all hover:bg-red-700 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50"
              title="Remove logo"
              aria-label={`Remove brand logo ${index + 1}`}
            >
              {removingIndex === index ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <X className="h-3.5 w-3.5" />
              )}
            </button>

            {/* ------------------------------------------------ */}
            {/* HOVER OVERLAY */}
            {/* ------------------------------------------------ */}

            <div className="pointer-events-none absolute inset-0 bg-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        ))}

        {/* ==================================================== */}
        {/* UPLOAD BOX */}
        {/* ==================================================== */}

        <button
          type="button"
          onClick={handleUploadClick}
          disabled={
            isUploading || removingIndex !== null
          }
          className="aspect-[16/10] rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-2 transition-all hover:border-amber-500 hover:bg-amber-50/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUploading ? (
            <div className="flex flex-col items-center justify-center gap-2">
              <Loader2 className="h-6 w-6 animate-spin text-amber-500" />

              <span className="text-xs font-semibold text-zinc-600">
                Uploading...
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100">
                <Plus className="h-5 w-5 text-amber-600" />
              </div>

              <span className="text-xs font-bold text-zinc-600">
                Upload Logo
              </span>

              <span className="text-[10px] text-zinc-400">
                JPG, PNG, WEBP, SVG
              </span>

            </div>
          )}
        </button>
      </div>

      {/* ====================================================== */}
      {/* EMPTY STATE */}
      {/* ====================================================== */}

      {value.length === 0 && !isUploading && (
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <ImageIcon className="h-4 w-4" />

          <span>
            No brand logos uploaded yet.
          </span>
        </div>
      )}

      {/* ====================================================== */}
      {/* ERROR MESSAGE */}
      {/* ====================================================== */}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2">
          <p className="text-xs font-medium text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* ====================================================== */}
      {/* HIDDEN FILE INPUT */}
      {/* ====================================================== */}

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/jpg,image/png,image/webp,image/svg+xml"
        onChange={handleFileChange}
        disabled={
          isUploading || removingIndex !== null
        }
        className="hidden"
      />

      {/* ====================================================== */}
      {/* INFO */}
      {/* ====================================================== */}

      <p className="text-[11px] text-zinc-400">
        You can upload multiple brand logos in WEBP format.
      </p>
    </div>
  );
}