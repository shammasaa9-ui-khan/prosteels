// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import React, { useState, useRef } from "react";
// import Image from "next/image";
// import { Upload, X, ImageIcon, Loader2 } from "lucide-react";
// import { createClient } from "@/lib/supabase/client";

// interface ImageUploadProps {
//   value: string;
//   onChange: (url: string) => void;
//   bucket: "hero-images" | "product-images";
//   label?: string;
// }

// export default function ImageUpload({
//   value,
//   onChange,
//   bucket,
//   label = "Upload Image",
// }: ImageUploadProps) {
//   const [isUploading, setIsUploading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const supabase = createClient();

//   // Helper to extract file path/name from public URL to delete from storage
//   const getPathFromUrl = (url: string, bucketName: string) => {
//     try {
//       const parts = url.split(`/public/${bucketName}/`);
//       return parts.length > 1 ? decodeURIComponent(parts[1]) : null;
//     } catch {
//       return null;
//     }
//   };

//   const handleUpload = async (file: File) => {
//     // 1. Validate file type
//     const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
//     if (!validTypes.includes(file.type)) {
//       setError("Only JPG, JPEG, PNG, and WEBP formats are allowed.");
//       return;
//     }

//     // 2. Validate file size (5MB max)
//     const maxSize = 5 * 1024 * 1024;
//     if (file.size > maxSize) {
//       setError("File size must be under 5MB.");
//       return;
//     }

//     setIsUploading(true);
//     setError(null);

//     try {
//       // 3. Keep track of the old image URL to delete later if replacement is successful
//       const oldImageUrl = value;

//       // 4. Create unique filename
//       const fileExt = file.name.split(".").pop();
//       const fileName = `${crypto.randomUUID()}.${fileExt}`;
//       const filePath = `${fileName}`;

//       // 5. Upload new file to Supabase storage
//       const { data, error: uploadError } = await supabase.storage
//         .from(bucket)
//         .upload(filePath, file, {
//           cacheControl: "3600",
//           upsert: false,
//         });

//       if (uploadError) {
//         throw uploadError;
//       }

//       // 6. Get public URL
//       const { data: publicUrlData } = supabase.storage
//         .from(bucket)
//         .getPublicUrl(filePath);

//       const newImageUrl = publicUrlData.publicUrl;

//       // 7. Update parent form state with the new URL
//       onChange(newImageUrl);

//       // 8. Delete the old image file if there was one
//       if (oldImageUrl) {
//         const oldPath = getPathFromUrl(oldImageUrl, bucket);
//         if (oldPath) {
//           // Delete asynchronously, don't block user flow
//           supabase.storage.from(bucket).remove([oldPath]);
//         }
//       }
//     } catch (err: any) {
//       console.error("Upload error:", err);
//       setError(err.message || "An error occurred during file upload.");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       handleUpload(e.target.files[0]);
//     }
//   };

//   const handleRemove = async () => {
//     if (!value) return;

//     setError(null);
//     const oldImageUrl = value;
//     onChange("");

//     // Try to delete from storage
//     const oldPath = getPathFromUrl(oldImageUrl, bucket);
//     if (oldPath) {
//       try {
//         await supabase.storage.from(bucket).remove([oldPath]);
//       } catch (err) {
//         console.error("Failed to delete image from storage:", err);
//       }
//     }
//   };

//   const triggerInputClick = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//         {label}
//       </label>

//       {value ? (
//         <div className="relative group rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 aspect-video w-full max-w-md">
//           <Image
//             src={value}
//             alt="Uploaded preview"
//             fill
//             className="object-cover"
//           />
//           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
//             <button
//               type="button"
//               onClick={triggerInputClick}
//               className="p-2 bg-white text-zinc-900 rounded-full hover:bg-zinc-100 transition"
//               title="Replace image"
//             >
//               <Upload className="w-5 h-5" />
//             </button>
//             <button
//               type="button"
//               onClick={handleRemove}
//               className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
//               title="Delete image"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         </div>
//       ) : (
//         <div
//           onClick={triggerInputClick}
//           className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-xl p-8 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-950 hover:border-zinc-400 dark:hover:border-zinc-700 transition aspect-video w-full max-w-md text-zinc-500"
//         >
//           {isUploading ? (
//             <div className="flex flex-col items-center gap-2">
//               <Loader2 className="w-8 h-8 animate-spin text-indigo-600 dark:text-indigo-400" />
//               <p className="text-sm font-medium">Uploading image...</p>
//             </div>
//           ) : (
//             <div className="flex flex-col items-center gap-2">
//               <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-full">
//                 <ImageIcon className="w-6 h-6" />
//               </div>
//               <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                 Click to upload
//               </p>
//               <p className="text-xs text-zinc-400">
//                 JPG, PNG, or WEBP (Max 5MB)
//               </p>
//             </div>
//           )}
//         </div>
//       )}

//       {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

//       <input
//         ref={fileInputRef}
//         type="file"
//         accept="image/jpeg,image/jpg,image/png,image/webp"
//         onChange={handleFileChange}
//         disabled={isUploading}
//         className="hidden"
//       />
//     </div>
//   );
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  Upload,
  X,
  ImageIcon,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { convertToWebP } from "@/lib/imageToWebp";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  bucket: "hero-images" | "product-images" | "testimonial-images" | string;
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  bucket,
  label = "Product Image",
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const supabase = createClient();

  // --------------------------------------------------
  // Extract file path from Supabase public URL
  // --------------------------------------------------
  const getPathFromUrl = (
    url: string,
    bucketName: string
  ): string | null => {
    try {
      const parts = url.split(`/public/${bucketName}/`);

      if (parts.length > 1) {
        return decodeURIComponent(parts[1]);
      }

      return null;
    } catch {
      return null;
    }
  };

  // --------------------------------------------------
  // Validate image
  // --------------------------------------------------
  const validateFile = (file: File) => {
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!validTypes.includes(file.type)) {
      return "Only JPG, JPEG, PNG, and WEBP formats are allowed.";
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      return "File size must be under 5MB.";
    }

    return null;
  };

  // --------------------------------------------------
  // Upload image
  // --------------------------------------------------
  const handleUpload = async (file: File) => {
    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const oldImageUrl = value;

      // Convert image to WEBP format
      const webpFile = await convertToWebP(file);

      // Create unique webp filename
      const fileName = `${crypto.randomUUID()}.webp`;

      const filePath = fileName;

      // Upload to Supabase Storage
      let targetBucket = bucket;
      let uploadResult = await supabase.storage
        .from(targetBucket)
        .upload(filePath, webpFile, {
          cacheControl: "3600",
          contentType: "image/webp",
          upsert: false,
        });

      // If target bucket fails for any reason (e.g. 400, 404, bucket missing), fallback to product-images bucket
      if (uploadResult.error && targetBucket !== "product-images") {
        targetBucket = "product-images";
        uploadResult = await supabase.storage
          .from(targetBucket)
          .upload(filePath, webpFile, {
            cacheControl: "3600",
            contentType: "image/webp",
            upsert: false,
          });
      }

      if (uploadResult.error) {
        throw uploadResult.error;
      }

      // Get public URL
      const { data: publicUrlData } = supabase.storage
        .from(targetBucket)
        .getPublicUrl(filePath);

      const newImageUrl = publicUrlData.publicUrl;

      // Update parent state
      onChange(newImageUrl);

      // Delete old image after successful replacement
      if (oldImageUrl && oldImageUrl !== newImageUrl) {
        const oldPath = getPathFromUrl(oldImageUrl, targetBucket);

        if (oldPath) {
          void supabase.storage.from(targetBucket).remove([oldPath]);
        }
      }
    } catch (err: any) {
      console.error("Upload error:", err);

      setError(
        err?.message || "An error occurred during image upload."
      );
    } finally {
      setIsUploading(false);

      // Allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // --------------------------------------------------
  // File input
  // --------------------------------------------------
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      void handleUpload(file);
    }
  };

  // --------------------------------------------------
  // Drag events
  // --------------------------------------------------
  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isUploading) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDragging(false);
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDragging(false);

    if (isUploading) return;

    const file = e.dataTransfer.files?.[0];

    if (file) {
      void handleUpload(file);
    }
  };

  // --------------------------------------------------
  // Open file picker
  // --------------------------------------------------
  const triggerInputClick = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  // --------------------------------------------------
  // Remove image
  // --------------------------------------------------
  const handleRemove = async () => {
    if (!value) return;

    setError(null);

    const oldImageUrl = value;

    // Clear parent value
    onChange("");

    const oldPath = getPathFromUrl(oldImageUrl, bucket);

    if (oldPath) {
      try {
        await supabase.storage
          .from(bucket)
          .remove([oldPath]);
      } catch (err) {
        console.error(
          "Failed to delete image from storage:",
          err
        );
      }
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Label */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
          {label}
        </label>

        {value && !isUploading && (
          <span className="text-xs font-medium text-emerald-600">
            Image uploaded
          </span>
        )}
      </div>

      {/* ------------------------------------------------ */}
      {/* IMAGE PREVIEW */}
      {/* ------------------------------------------------ */}
      {value ? (
        <div className="group relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          {/* Image */}
          <div className="relative aspect-[16/10] w-full bg-zinc-50">
            <Image
              src={value}
              alt="Uploaded product image"
              fill
              className="object-contain p-5"
              sizes="(max-width: 768px) 100vw, 600px"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {/* Replace */}
              <button
                type="button"
                onClick={triggerInputClick}
                disabled={isUploading}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-lg transition hover:bg-zinc-100 disabled:opacity-50"
              >
                <RefreshCw className="h-4 w-4" />
                Replace
              </button>

              {/* Remove */}
              <button
                type="button"
                onClick={handleRemove}
                disabled={isUploading}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-red-700 disabled:opacity-50"
              >
                <X className="h-4 w-4" />
                Remove
              </button>
            </div>

            {/* Uploading overlay */}
            {isUploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-amber-600" />

                  <p className="text-sm font-semibold text-zinc-800">
                    Uploading image...
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom information */}
          <div className="flex items-center justify-between border-t border-zinc-200 bg-white px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-zinc-800">
                Product image
              </p>

              <p className="text-[11px] text-zinc-500">
                Click Replace to choose another image
              </p>
            </div>

            <button
              type="button"
              onClick={triggerInputClick}
              className="text-xs font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Change
            </button>
          </div>
        </div>
      ) : (
        /* ------------------------------------------------ */
        /* EMPTY UPLOAD AREA */
        /* ------------------------------------------------ */
        <div
          onClick={triggerInputClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative flex
            min-h-[300px]
            w-full
            cursor-pointer
            flex-col
            items-center
            justify-center
            rounded-2xl
            border
            bg-white
            px-6
            py-12
            text-center
            transition-all
            duration-200
            ${
              isDragging
                ? "border-amber-500 bg-amber-50/50"
                : "border-zinc-300 hover:border-amber-400 hover:bg-zinc-50"
            }
          `}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50">
                <Loader2 className="h-7 w-7 animate-spin text-amber-600" />
              </div>

              <div>
                <p className="text-sm font-semibold text-zinc-800">
                  Uploading image...
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  Please wait
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Icon */}
              <div
                className={`
                  mb-5
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  transition
                  ${
                    isDragging
                      ? "border-amber-300 bg-amber-100"
                      : "border-zinc-200 bg-zinc-50"
                  }
                `}
              >
                <ImageIcon
                  className={`
                    h-7
                    w-7
                    ${
                      isDragging
                        ? "text-amber-600"
                        : "text-zinc-500"
                    }
                  `}
                />
              </div>

              {/* Main text */}
              <p className="text-base font-semibold text-zinc-900">
                {isDragging
                  ? "Drop image here"
                  : "Click to upload"}
              </p>

              {/* Drag text */}
              <p className="mt-1 text-sm text-zinc-500">
                or drag and drop your image here
              </p>

              {/* Formats */}
              <div className="mt-5 flex items-center gap-2">
                <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-500">
                  WEBP
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2">
          <X className="h-4 w-4 shrink-0 text-red-500" />

          <p className="text-xs font-medium text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* Hidden input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        disabled={isUploading}
        className="hidden"
      />

      {/* Helper text */}
      {!value && !error && (
        <p className="text-xs text-zinc-400">
          Upload a clear product image for the best catalog
          presentation.
        </p>
      )}
    </div>
  );
}
