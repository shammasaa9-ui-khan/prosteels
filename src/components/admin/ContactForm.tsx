/* eslint-disable react-hooks/set-state-in-effect */
// "use client";

import React, { useEffect, useState } from "react";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Save,
  Loader2,
  ExternalLink,
  Trash2,
  X,
} from "lucide-react";

import { ContactBranch } from "@/types/database";

interface ContactFormProps {
  initialData: ContactBranch;
  onSubmit: (data: ContactBranch) => Promise<void>;
  onDelete?: (data: ContactBranch) => Promise<void>;
  onCancel?: () => void;
  formTitle?: string;
}

export default function ContactForm({
  initialData,
  onSubmit,
  onDelete,
  onCancel,
  formTitle,
}: ContactFormProps) {
  const [formData, setFormData] =
    useState<ContactBranch>(initialData);

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (
    field: keyof ContactBranch,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSuccess(false);
    setError(null);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSaving(true);
    setSuccess(false);
    setError(null);

    try {
      await onSubmit(formData);

      setSuccess(true);
    } catch (err: unknown) {
      console.error("Save branch error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save branch details."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;

    setIsDeleting(true);
    setError(null);

    try {
      await onDelete(formData);
    } catch (err: unknown) {
      console.error("Delete branch error:", err);
      setError(
        err instanceof Error ? err.message : "Failed to delete branch."
      );
      setIsDeleting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20"
    >
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between border-b border-zinc-800 pb-5">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
            {formTitle || `Branch ${formData.branch_order}`}
          </p>

          <h2 className="text-2xl font-bold text-white">
            {formData.branch_name ||
              `Branch ${formData.branch_order}`}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {onDelete && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting || isSaving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-900/50 bg-red-950/30 px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-900/40 hover:text-red-300 transition disabled:opacity-50"
            >
              {isDeleting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" />
              )}
              Delete
            </button>
          )}

          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-2.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-500">
              <MapPin className="h-5 w-5" />
            </div>
          )}
        </div>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Branch Name */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-zinc-300">
            Branch Name
          </label>

          <input
            type="text"
            value={formData.branch_name}
            onChange={(e) =>
              handleChange(
                "branch_name",
                e.target.value
              )
            }
            placeholder="Enter branch name"
            required
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Phone className="h-4 w-4 text-amber-500" />
            Phone Number
          </label>

          <input
            type="text"
            value={formData.phone}
            onChange={(e) =>
              handleChange(
                "phone",
                e.target.value
              )
            }
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <MessageSquare className="h-4 w-4 text-emerald-500" />
            WhatsApp Number
          </label>

          <input
            type="text"
            value={formData.whatsapp}
            onChange={(e) =>
              handleChange(
                "whatsapp",
                e.target.value
              )
            }
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-emerald-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Mail className="h-4 w-4 text-amber-500" />
            Email Address
          </label>

          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              handleChange(
                "email",
                e.target.value
              )
            }
            placeholder="branch@example.com"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>

        {/* Working Hours */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Clock className="h-4 w-4 text-amber-500" />
            Working Hours
          </label>

          <input
            type="text"
            value={formData.working_hours}
            onChange={(e) =>
              handleChange(
                "working_hours",
                e.target.value
              )
            }
            placeholder="Mon - Sat: 8:00 AM - 6:00 PM"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <MapPin className="h-4 w-4 text-amber-500" />
            Location / Address
          </label>

          <textarea
            value={formData.address}
            onChange={(e) =>
              handleChange(
                "address",
                e.target.value
              )
            }
            placeholder="Enter complete branch address"
            rows={3}
            className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>

        {/* Google Maps */}
        <div className="md:col-span-2">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <ExternalLink className="h-4 w-4 text-amber-500" />
            Google Maps URL
          </label>

          <input
            type="url"
            value={formData.map_url}
            onChange={(e) =>
              handleChange(
                "map_url",
                e.target.value
              )
            }
            placeholder="https://maps.google.com/..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500"
          />
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mt-5 rounded-xl border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm font-medium text-red-400">
          {error}
        </div>
      )}

      {/* SUCCESS */}
      {success && (
        <div className="mt-5 rounded-xl border border-emerald-900/50 bg-emerald-950/20 px-4 py-3 text-sm font-medium text-emerald-400">
          {formData.branch_name ||
            `Branch ${formData.branch_order}`}{" "}
          saved successfully.
        </div>
      )}

      {/* SAVE / CANCEL */}
      <div className="mt-6 flex items-center justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving || isDeleting}
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSaving || isDeleting}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Branch
            </>
          )}
        </button>
      </div>
    </form>
  );
}