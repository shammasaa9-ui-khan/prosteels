/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Plus,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Edit2,
  Trash2,
  MessageSquare,
} from "lucide-react";

import AdminLayout from "@/components/admin/AdminLayout";
import ContactForm from "@/components/admin/ContactForm";

import { createClient } from "@/lib/supabase/client";
import { ContactBranch } from "@/types/database";

export default function AdminContact() {
  const [branches, setBranches] = useState<ContactBranch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Modal form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<ContactBranch | null>(
    null
  );

  const supabase = createClient();

  const fetchBranches = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from("contact_branches")
        .select("*")
        .order("branch_order", {
          ascending: true,
        });

      if (fetchError) {
        throw fetchError;
      }

      const defaultBranches: ContactBranch[] = [
        {
          id: "",
          branch_name: "PROSTEELS-Tubes & Sheets (Chattipparamba)",
          phone: "+91 97479 73134",
          whatsapp: "919747973134",
          email: "chattipparamba@PROSTEELS.com",
          address:
            "Main Road, Chattipparamba, Malappuram District, Kerala - 676504",
          map_url: "https://maps.google.com/?q=Chattiparamba+Malappuram",
          working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
          branch_order: 1,
        },
        {
          id: "",
          branch_name: "PROSTEELS-Tubes & Sheets (Vengara)",
          phone: "+91 97479 73135",
          whatsapp: "919747973134",
          email: "vengara@PROSTEELS.com",
          address: "Vengara Junction, Main Road, Vengara, Malappuram - 676304",
          map_url: "https://maps.google.com/?q=Vengara+Malappuram",
          working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
          branch_order: 2,
        },
        {
          id: "",
          branch_name: "PROSTEELS-Building Materials (Nelloli)",
          phone: "+91 97479 73136",
          whatsapp: "919747973134",
          email: "nellyoli@PROSTEELS.com",
          address:
            "Bypass Road, Nellyoli, Malappuram District, Kerala - 676505",
          map_url: "https://maps.google.com/?q=Nelloli+Malappuram",
          working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
          branch_order: 3,
        },
      ];

      if (data && data.length > 0) {
        setBranches(data as ContactBranch[]);
      } else {
        setBranches(defaultBranches);
      }
    } catch (err: unknown) {
      console.error("Fetch contact branches error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to load contact branches."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleOpenAddModal = () => {
    const nextOrder =
      branches.length > 0
        ? Math.max(...branches.map((b) => b.branch_order || 0)) + 1
        : 1;

    setEditingBranch({
      id: "",
      branch_name: "",
      phone: "",
      whatsapp: "",
      email: "",
      address: "",
      map_url: "",
      working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
      branch_order: nextOrder,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (branch: ContactBranch) => {
    setEditingBranch(branch);
    setIsModalOpen(true);
  };

  const handleDeleteBranch = async (branch: ContactBranch) => {
    if (
      !confirm(
        `Are you sure you want to delete "${
          branch.branch_name || "this branch"
        }"?`
      )
    ) {
      return;
    }

    try {
      if (branch.id) {
        const { error: deleteError } = await supabase
          .from("contact_branches")
          .delete()
          .eq("id", branch.id);

        if (deleteError) {
          throw deleteError;
        }
      }

      setBranches((prev) =>
        prev.filter((item) =>
          branch.id
            ? item.id !== branch.id
            : item.branch_order !== branch.branch_order
        )
      );

      if (isModalOpen && editingBranch?.id === branch.id) {
        setIsModalOpen(false);
        setEditingBranch(null);
      }

      setSuccessMsg("Branch deleted successfully.");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: unknown) {
      console.error("Delete branch error:", err);
      setError(
        err instanceof Error ? err.message : "Failed to delete branch."
      );
    }
  };

  const handleSubmitForm = async (branch: ContactBranch) => {
    const payload = {
      branch_name: branch.branch_name,
      phone: branch.phone,
      whatsapp: branch.whatsapp,
      email: branch.email,
      address: branch.address,
      map_url: branch.map_url,
      working_hours: branch.working_hours,
      branch_order: branch.branch_order,
      updated_at: new Date().toISOString(),
    };

    try {
      if (branch.id) {
        // Update existing branch
        const { data, error: updateError } = await supabase
          .from("contact_branches")
          .update(payload)
          .eq("id", branch.id)
          .select()
          .single();

        if (updateError) {
          throw updateError;
        }

        const updated = data as ContactBranch;
        setBranches((prev) =>
          prev.map((item) => (item.id === branch.id ? updated : item))
        );
        setSuccessMsg(`Branch "${updated.branch_name}" updated successfully!`);
      } else {
        // Insert new branch
        const { data, error: insertError } = await supabase
          .from("contact_branches")
          .insert(payload)
          .select()
          .single();

        if (insertError) {
          throw insertError;
        }

        const inserted = data as ContactBranch;
        setBranches((prev) => [...prev, inserted]);
        setSuccessMsg(`Branch "${inserted.branch_name}" added successfully!`);
      }

      setIsModalOpen(false);
      setEditingBranch(null);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: unknown) {
      console.error("Save branch error:", err);
      throw err;
    }
  };

  return (
    <AdminLayout title="Branch Settings">
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Branch Settings</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Manage all branch locations, phone numbers, and working hours.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black shadow-lg shadow-amber-500/10 transition hover:bg-amber-400"
        >
          <Plus className="h-4 w-4" />
          Add New Branch
        </button>
      </div>

      {/* NOTIFICATIONS */}
      {successMsg && (
        <div className="mb-6 rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-4 text-sm font-medium text-emerald-400 shadow-md">
          {successMsg}
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-xl border border-red-900/50 bg-red-950/30 p-4 text-sm font-medium text-red-400 shadow-md">
          {error}
        </div>
      )}

      {/* POPUP MODAL FOR ADD / EDIT BRANCH */}
      {isModalOpen && editingBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl">
            <ContactForm
              initialData={editingBranch}
              onSubmit={handleSubmitForm}
              onDelete={editingBranch.id ? handleDeleteBranch : undefined}
              onCancel={() => {
                setIsModalOpen(false);
                setEditingBranch(null);
              }}
              formTitle={
                editingBranch.id ? "Edit Branch Details" : "Create New Branch"
              }
            />
          </div>
        </div>
      )}

      {/* BRANCH CARDS LIST */}
      {isLoading ? (
        <div className="flex h-[50vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : branches.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 p-12 text-center">
          <Building2 className="mb-4 h-12 w-12 text-zinc-600" />
          <h3 className="text-lg font-bold text-white">No branches found</h3>
          <p className="mt-1 text-sm text-zinc-400">
            Click &quot;Add New Branch&quot; to create your first store location.
          </p>
          <button
            onClick={handleOpenAddModal}
            type="button"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-400"
          >
            <Plus className="h-4 w-4" />
            Add Branch Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch) => (
            <div
              key={branch.id || `branch-${branch.branch_order}`}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg shadow-black/20 hover:border-zinc-700 transition"
            >
              <div>
                {/* BRANCH BADGE HEADER */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-1">
                      Order #{branch.branch_order}
                    </span>
                    <h3 className="text-lg font-bold text-white line-clamp-1">
                      {branch.branch_name || "Unnamed Branch"}
                    </h3>
                  </div>
                  <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-500 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>

                {/* DETAILS PREVIEW */}
                <div className="space-y-3 text-xs text-zinc-300">
                  {branch.phone && (
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span className="font-semibold">{branch.phone}</span>
                    </div>
                  )}

                  {branch.whatsapp && (
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>{branch.whatsapp}</span>
                    </div>
                  )}

                  {branch.email && (
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">{branch.email}</span>
                    </div>
                  )}

                  {branch.working_hours && (
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span>{branch.working_hours}</span>
                    </div>
                  )}

                  {branch.address && (
                    <p className="mt-2 pt-2 border-t border-zinc-900 text-zinc-400 line-clamp-2 leading-relaxed">
                      {branch.address}
                    </p>
                  )}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-6 pt-4 border-t border-zinc-900 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleOpenEditModal(branch)}
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white text-xs font-bold transition"
                >
                  <Edit2 className="h-3.5 w-3.5 text-amber-500" />
                  Edit Branch
                </button>

                <button
                  onClick={() => handleDeleteBranch(branch)}
                  type="button"
                  className="p-2.5 rounded-xl border border-red-900/40 bg-red-950/20 text-red-400 hover:bg-red-950/50 hover:text-red-300 transition"
                  title="Delete Branch"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}

