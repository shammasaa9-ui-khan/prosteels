"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  Layers,
  ArrowRight,
  X,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { Product } from "@/types/database";

interface ProductsSectionProps {
  products: Product[];
}

export default function ProductsSection({
  products,
}: ProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Unique categories and brands
  const { categories, brands } = useMemo(() => {
    const cats = new Set<string>();
    const brs = new Set<string>();

    products.forEach((product) => {
      if (product.category) {
        cats.add(product.category);
      }

      if (product.brand) {
        brs.add(product.brand);
      }
    });

    return {
      categories: Array.from(cats),
      brands: Array.from(brs),
    };
  }, [products]);

  // Filter products
  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        (product.description || "")
          .toLowerCase()
          .includes(query) ||
        (product.brand || "")
          .toLowerCase()
          .includes(query) ||
        (product.category || "")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        !selectedCategory ||
        product.category === selectedCategory;

      const matchesBrand =
        !selectedBrand ||
        product.brand === selectedBrand;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand
      );
    });
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedBrand,
  ]);

  return (
    <section
      id="products"
      className="relative bg-white pt-28 sm:pt-32 pb-24"
    >
      {/* Subtle Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-white to-white" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">

        {/* =========================
            SECTION HEADER
        ========================== */}
        <div className="mx-auto max-w-3xl space-y-4 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-600">
            <Layers className="h-3.5 w-3.5" />
            Inventory Catalog
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl">
            Our Premium Products
          </h2>

          {/* Description */}
          <p className="text-base leading-relaxed text-zinc-600">
            Explore our comprehensive range of high-performance
            steel and structural components, meticulously crafted
            to support modern construction projects.
          </p>
        </div>

        {/* =========================
            CATALOG TOOLBAR
        ========================== */}
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3 shadow-md shadow-zinc-200/30 backdrop-blur-xl sm:p-4 md:flex-row">

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-1.5 pl-9 pr-3 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* Category */}
          {categories.length > 0 && (
            <div className="flex w-full items-center gap-2 md:w-auto">
              <Filter className="h-4 w-4 shrink-0 text-zinc-400" />

              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value)
                }
                className="w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-900 transition focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 md:w-40"
              >
                <option value="">
                  All Categories
                </option>

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Brand */}
          {brands.length > 0 && (
            <div className="flex w-full items-center gap-2 md:w-auto">
              <Filter className="h-4 w-4 shrink-0 text-zinc-400" />

              <select
                value={selectedBrand}
                onChange={(e) =>
                  setSelectedBrand(e.target.value)
                }
                className="w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-900 transition focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 md:w-40"
              >
                <option value="">
                  All Brands
                </option>

                {brands.map((brand) => (
                  <option
                    key={brand}
                    value={brand}
                  >
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* =========================
            RESULTS COUNT
        ========================== */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-zinc-500">
            Showing{" "}
            <span className="font-bold text-zinc-900">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1
              ? "product"
              : "products"}
          </p>

          {(searchQuery ||
            selectedCategory ||
            selectedBrand) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("");
                setSelectedBrand("");
              }}
              className="text-sm font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* =========================
            PRODUCTS GRID
        ========================== */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 py-20 text-center">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100">
              <Search className="h-6 w-6 text-zinc-400" />
            </div>

            <p className="text-lg font-bold text-zinc-900">
              No products match your search
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Try revising your query or clearing the
              selected filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group cursor-pointer flex flex-col justify-between overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content Details */}
                <div className="flex flex-1 flex-col space-y-3 pt-5">
                  {/* Title (Bold Red) */}
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-red-600 group-hover:text-red-700 transition-colors">
                    {product.name}
                  </h3>

                  {/* Description */}
                  {product.description && (
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-600 line-clamp-4">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* =========================
          PRODUCT DETAILS MODAL
      ========================== */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-all"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-zinc-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-100 mb-6">
              <Image
                src={selectedProduct.image_url}
                alt={selectedProduct.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Category / Brand Tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              {selectedProduct.category && (
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 border border-amber-500/20">
                  {selectedProduct.category}
                </span>
              )}
              {selectedProduct.brand && (
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-700 border border-zinc-200">
                  {selectedProduct.brand}
                </span>
              )}
            </div>

            {/* Modal Title (Red Bold) */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-red-600 tracking-tight mb-4">
              {selectedProduct.name}
            </h2>

            {/* Full Description */}
            {selectedProduct.description && (
              <p className="text-base sm:text-lg leading-relaxed text-zinc-700 whitespace-pre-line mb-8">
                {selectedProduct.description}
              </p>
            )}

            {/* Modal CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-zinc-100">
              <Link
                href="/contact"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all"
              >
                Inquire & Get Quote
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="https://wa.me/?text=Hi,%20I'm%20interested%20in%20learning%20more%20about%20Prosteels%20products."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-3.5 text-sm font-bold text-zinc-800 hover:bg-zinc-100 transition-all"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}