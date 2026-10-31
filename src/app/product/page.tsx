import type { Metadata } from "next";
import ProductsSection from "@/components/home/products-section";
import { createClient } from "@/lib/supabase/server";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PROSTEELS | Steel & Building Material Products Catalog Malappuram",
  description:
    "Explore PROSTEELS building materials and steel catalog in Malappuram: TMT steel bars, roofing sheets, GI pipes, GP pipes, GP sheets, and MS structural angles. High quality & site delivery.",
  alternates: {
    canonical: "https://PROSTEELS.in/product",
  },
  openGraph: {
    title: "Steel & Building Material Products Catalog | PROSTEELS Malappuram",
    description:
      "TMT steel bars, roofing sheets, GI/GP pipes, and MS structural steel sections available across Malappuram, Kerala.",
    url: "https://PROSTEELS.in/product",
    siteName: "PROSTEELS",
    type: "website",
  },
};

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching products:", error);
  }

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PROSTEELS Building Materials & Steel Catalog",
    url: "https://PROSTEELS.in/product",
    numberOfItems: products?.length || 6,
    itemListElement: (products && products.length > 0 ? products : [
      { name: "TMT Steel Bars", slug: "tmt-rebars" },
      { name: "Roofing Sheets", slug: "roofing-sheets" },
      { name: "GI Pipes", slug: "gi-pipes" },
      { name: "GP Pipes", slug: "gp-pipes" },
      { name: "GP Sheets", slug: "gp-sheets" },
      { name: "MS Angles & Sections", slug: "ms-angles" },
    ]).map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.name,
      url: `https://PROSTEELS.in/product/${p.slug || "tmt-rebars"}`,
    })),
  };

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={itemListSchema} />
      <ProductsSection products={products ?? []} />
    </main>
  );
}

