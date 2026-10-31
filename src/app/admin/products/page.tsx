/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, Eye, EyeOff, Loader2, Search, Filter } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/supabase/client";
import { Product } from "@/types/database";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  // Form toggles
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const supabase = createClient();

  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("products")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setProducts(data || []);
    } catch (err: any) {
      console.error("Fetch products error:", err);
      setError(err.message || "Failed to load product catalog.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Compute unique categories and brands for the filter dropdowns dynamically
  const { categories, brands } = useMemo(() => {
    const cats = new Set<string>();
    const brs = new Set<string>();
    products.forEach((p) => {
      if (p.category) cats.add(p.category);
      if (p.brand) brs.add(p.brand);
    });
    return {
      categories: Array.from(cats),
      brands: Array.from(brs),
    };
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.brand || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.category || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      const matchesBrand = !selectedBrand || product.brand === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchQuery, selectedCategory, selectedBrand]);

  const handleFormSubmit = async (formData: any) => {
    try {
      if (editingProduct) {
        // UPDATE
        const { error: updateError } = await supabase
          .from("products")
          .update(formData)
          .eq("id", editingProduct.id);

        if (updateError) {
          if (
            updateError.code === "PGRST204" ||
            updateError.message?.includes("brand_")
          ) {
            const fallbackData = { ...formData };
            delete fallbackData.brand_description;
            delete fallbackData.brand_logos;
            const { error: retryError } = await supabase
              .from("products")
              .update(fallbackData)
              .eq("id", editingProduct.id);
            if (retryError) throw retryError;
          } else {
            throw updateError;
          }
        }
        setSuccess("Product updated successfully!");
      } else {
        // INSERT
        const { error: insertError } = await supabase
          .from("products")
          .insert([formData]);

        if (insertError) {
          if (
            insertError.code === "PGRST204" ||
            insertError.message?.includes("brand_")
          ) {
            const fallbackData = { ...formData };
            delete fallbackData.brand_description;
            delete fallbackData.brand_logos;
            const { error: retryError } = await supabase
              .from("products")
              .insert([fallbackData]);
            if (retryError) throw retryError;
          } else {
            throw insertError;
          }
        }
        setSuccess("Product created successfully!");
      }

      setIsFormOpen(false);
      setEditingProduct(null);
      fetchProducts();

      // Clear success message
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      throw err;
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      const { error: toggleError } = await supabase
        .from("products")
        .update({ is_active: !product.is_active })
        .eq("id", product.id);

      if (toggleError) throw toggleError;

      // Update state locally
      setProducts(
        products.map((p) =>
          p.id === product.id ? { ...p, is_active: !p.is_active } : p
        )
      );
      setSuccess(`Product ${!product.is_active ? "activated" : "deactivated"} successfully.`);
      setTimeout(() => setSuccess(null), 2000);
    } catch (err: any) {
      console.error("Toggle active error:", err);
      setError(err.message || "Failed to update product status.");
    }
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Are you sure you want to delete product "${product.name}"? This will permanently delete the database record and associated image.`)) {
      return;
    }

    try {
      // 1. Delete product record from DB
      const { error: deleteError } = await supabase
        .from("products")
        .delete()
        .eq("id", product.id);

      if (deleteError) throw deleteError;

      // 2. Delete associated image from storage
      try {
        const parts = product.image_url.split(`/public/product-images/`);
        const imagePath = parts.length > 1 ? decodeURIComponent(parts[1]) : null;
        if (imagePath) {
          await supabase.storage.from("product-images").remove([imagePath]);
        }
      } catch (storageErr) {
        console.error("Failed to delete product image from storage:", storageErr);
      }

      setSuccess("Product deleted successfully.");
      fetchProducts();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      console.error("Delete product error:", err);
      setError(err.message || "Failed to delete product.");
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  return (
    <AdminLayout title="Products Catalog">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">
            Manage your steel products catalog. Only active products appear on the public website.
          </p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleAddClick}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-black font-semibold rounded-lg text-sm transition shadow-md shadow-amber-500/10 cursor-pointer self-start"
          >
            <Plus className="w-5 h-5" />
            Add Product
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

      {/* Form or Table View */}
      {isFormOpen ? (
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingProduct(null);
          }}
        />
      ) : (
        <div className="space-y-4">
          {/* Search & Filter Toolbar */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-xs flex flex-col md:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search products by name, description, brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="h-4.5 w-4.5 text-zinc-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-48 px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="h-4.5 w-4.5 text-zinc-400" />
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full md:w-48 px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              >
                <option value="">All Brands</option>
                {brands.map((br) => (
                  <option key={br} value={br}>
                    {br}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Product list table */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs">
            {isLoading ? (
              <div className="flex h-48 items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-zinc-400">
                <p className="text-base font-semibold">No products found</p>
                <p className="text-sm text-zinc-500 mt-1">
                  Try adjusting your search query, selecting different filters, or add a new product.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      <th className="px-6 py-4 w-24">Image</th>
                      <th className="px-6 py-4">Product Info</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Brand</th>
                      <th className="px-6 py-4 w-28 text-center">Display Order</th>
                      <th className="px-6 py-4 w-28 text-center">Status</th>
                      <th className="px-6 py-4 w-32 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-zinc-50/50 dark:hover:bg-zinc-950/20 transition-colors"
                      >
                        {/* Image */}
                        <td className="px-6 py-4">
                          <div className="relative rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 h-12 w-12">
                            <Image
                              src={product.image_url}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                        </td>

                        {/* Name and Slug */}
                        <td className="px-6 py-4 space-y-1">
                          <div className="font-bold text-zinc-900 dark:text-zinc-150">
                            {product.name}
                          </div>
                          <div className="text-xs text-zinc-400 font-mono">
                            slug: {product.slug}
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-4 text-zinc-650 dark:text-zinc-350">
                          {product.category || (
                            <span className="text-xs text-zinc-400 italic">None</span>
                          )}
                        </td>

                        {/* Brand */}
                        <td className="px-6 py-4 text-zinc-650 dark:text-zinc-350">
                          {product.brand || (
                            <span className="text-xs text-zinc-400 italic">None</span>
                          )}
                        </td>

                        {/* Display Order */}
                        <td className="px-6 py-4 text-center font-semibold text-zinc-650 dark:text-zinc-400">
                          {product.display_order}
                        </td>

                        {/* Status Toggle */}
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleToggleActive(product)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer transition ${
                              product.is_active
                                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-250 dark:border-emerald-900/40 text-emerald-650 dark:text-emerald-455"
                                : "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-550 dark:text-zinc-400"
                            }`}
                          >
                            {product.is_active ? (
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
                            onClick={() => handleEditClick(product)}
                            className="inline-flex items-center p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-950 hover:text-amber-500 transition cursor-pointer text-zinc-600 dark:text-zinc-400"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(product)}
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
        </div>
      )}
    </AdminLayout>
  );
}

