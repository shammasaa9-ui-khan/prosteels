
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  Building2,
  RotateCcw,
  Tag,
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

  /* =========================================================
     UNIQUE CATEGORIES & BRANDS
  ========================================================= */

  const { categories, brands } = useMemo(() => {
    const cats = new Set<string>();
    const brs = new Set<string>();

    products.forEach((product) => {
      if (product.category?.trim()) {
        cats.add(product.category.trim());
      }

      if (product.brand?.trim()) {
        brs.add(product.brand.trim());
      }
    });

    return {
      categories: Array.from(cats),
      brands: Array.from(brs),
    };
  }, [products]);

  /* =========================================================
     FILTER PRODUCTS
  ========================================================= */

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

  /* =========================================================
     ACTIVE FILTERS
  ========================================================= */

  const hasActiveFilters =
    Boolean(searchQuery) ||
    Boolean(selectedCategory) ||
    Boolean(selectedBrand);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedBrand("");
  };

  return (
    <section
      id="products"
      className="relative bg-white py-10 sm:py-20 md:py-28 text-zinc-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mx-auto mb-6 sm:mb-10 md:mb-14 max-w-3xl text-center">

          <div className="mb-2 sm:mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-700 shadow-xs">
            <Building2 className="h-3.5 w-3.5" />
            Premium Building Materials
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight">
            Quality Products
          </h1>

        </div>

        {/* =====================================================
            AVAILABLE BRANDS
        ===================================================== */}

        {brands.length > 0 && (
          <div className="mb-5 sm:mb-8 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 sm:p-6">

            <div className="mb-3 sm:mb-4 flex flex-col gap-2 border-b border-zinc-200 pb-3 sm:pb-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-zinc-900">
                  <Tag className="h-4 w-4 text-amber-600" />
                  Available Brands
                </h3>

                <p className="mt-0.5 text-xs text-zinc-500">
                  Trusted brands for quality and reliable building solutions.
                </p>
              </div>

              {selectedBrand && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand("")}
                  className="text-xs font-bold text-amber-600 transition hover:text-amber-700"
                >
                  Show All Brands
                </button>
              )}

            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">

              {brands.map((brand) => {
                const isSelected =
                  selectedBrand === brand;

                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() =>
                      setSelectedBrand(
                        isSelected ? "" : brand
                      )
                    }
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm ${
                      isSelected
                        ? "border-amber-500 bg-amber-500 text-zinc-950 shadow-sm"
                        : "border-zinc-200 bg-white text-zinc-800 hover:border-amber-500/60 hover:text-amber-700"
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}

            </div>

          </div>
        )}

        {/* =====================================================
            CATEGORY FILTER (Hidden on mobile/responsive)
        ===================================================== */}

        {categories.length > 0 && (
          <div className="mb-8 hidden md:flex flex-wrap justify-center gap-2">

            <button
              type="button"
              onClick={() => setSelectedCategory("")}
              className={`rounded-lg border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                selectedCategory === ""
                  ? "border-amber-500 bg-amber-500 text-zinc-950 shadow-sm"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-900"
              }`}
            >
              All Products
            </button>

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`rounded-lg border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  selectedCategory === category
                    ? "border-amber-500 bg-amber-500 text-zinc-950 shadow-sm"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-900"
                }`}
              >
                {category}
              </button>
            ))}

          </div>
        )}

        {/* =====================================================
            PREMIUM SEARCH + BRAND FILTER
        ===================================================== */}

        <div className="mb-6 sm:mb-8 flex flex-col items-center justify-between gap-3.5 sm:gap-4 rounded-2xl border border-zinc-200/90 bg-white p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-shadow sm:flex-row">

          {/* PREMIUM SEARCH INPUT */}

          <div className="relative w-full sm:max-w-md group">

            <div className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-lg bg-amber-500/10 p-1.5 text-amber-600 transition-colors group-focus-within:bg-amber-500 group-focus-within:text-zinc-950">
              <Search className="h-4 w-4" />
            </div>

            <input
              type="text"
              placeholder="Search products by title, type, category..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="w-full rounded-xl border border-zinc-200/90 bg-white py-2.5 sm:py-3 pl-11 pr-9 text-xs sm:text-sm font-medium text-zinc-900 outline-none shadow-2xs transition-all placeholder:text-zinc-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-bold text-zinc-500 transition hover:bg-zinc-200 hover:text-zinc-800"
              >
                ✕
              </button>
            )}

          </div>

          {/* FILTER */}

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">

            {brands.length > 0 && (
              <div className="flex items-center gap-2">

                <Filter className="h-4 w-4 shrink-0 text-zinc-400" />

                <select
                  value={selectedBrand}
                  onChange={(e) =>
                    setSelectedBrand(e.target.value)
                  }
                  className="cursor-pointer rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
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

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 transition hover:text-amber-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            )}

          </div>

        </div>

        {/* =====================================================
            RESULT COUNT
        ===================================================== */}

        <div className="mb-6 text-xs font-medium text-zinc-500 sm:text-sm">

          Showing{" "}
          <span className="font-bold text-zinc-900">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1
            ? "catalog item"
            : "catalog items"}

        </div>

        {/* =====================================================
            PRODUCT GRID
        ===================================================== */}

        {filteredProducts.length === 0 ? (

          /* EMPTY STATE */

          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 px-4 py-16 text-center">

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
              <Search className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-bold text-zinc-900">
              No Products Found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-zinc-500">
              Try adjusting your search query or clearing
              the category and brand filters.
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-600"
              >
                Clear All Filters
              </button>
            )}

          </div>

        ) : (

          /* ===================================================
             IMAGE STYLE PRODUCT CARDS
          =================================================== */

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (

              <Link
                key={product.id}
                href={`/product/${product.slug || product.id}`}
                prefetch={true}
                className="
                  group
                  relative
                  block
                  aspect-[4/5]
                  overflow-hidden
                  rounded-2xl
                  bg-zinc-900
                  shadow-sm
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >

                {/* ==========================================
                    PRODUCT IMAGE
                ========================================== */}

                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  sizes="
                    (max-width: 640px) 100vw,
                    (max-width: 1024px) 50vw,
                    (max-width: 1280px) 33vw,
                    25vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-105
                  "
                />

                {/* ==========================================
                    DARK GRADIENT
                ========================================== */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/55
                    via-45%
                    to-black/5
                  "
                />

                {/* ==========================================
                    SUBTLE HOVER OVERLAY
                ========================================== */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-black/0
                    transition-all
                    duration-500
                    group-hover:bg-black/10
                  "
                />

                {/* ==========================================
                    CONTENT
                ========================================== */}

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">

                  {/* CATEGORY */}

                  {product.category && (
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                      {product.category}
                    </p>
                  )}

                  {/* PRODUCT NAME */}

                  <h3
                    className="
                      max-w-[95%]
                      text-2xl
                      font-extrabold
                      leading-[1.05]
                      tracking-tight
                      text-white
                      sm:text-[26px]
                    "
                  >
                    {product.name}
                  </h3>

                  {/* DESCRIPTION */}

                  {product.description && (
                    <p
                      className="
                        mt-3
                        line-clamp-2
                        max-w-[95%]
                        text-xs
                        leading-relaxed
                        text-white/75
                        sm:text-sm
                      "
                    >
                      {/* {product.description} */}
                    </p>
                  )}

                  {/* BRAND */}

                  {product.brand && (
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                      {product.brand}
                    </p>
                  )}

                </div>

              </Link>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}