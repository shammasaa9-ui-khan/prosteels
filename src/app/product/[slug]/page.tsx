import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageSquare, CheckCircle2, Award } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Product } from "@/types/database";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const defaultSlugs = [
    "gp-sheets",
    "tmt-rebars",
    "gi-pipes",
    "roofing-sheets",
    "ms-angles",
    "gp-pipes",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06"
  ];

  try {
    const supabase = await createClient();
    const { data: products } = await supabase.from("products").select("slug, id, name");
    if (products && products.length > 0) {
      const slugs: string[] = [];
      products.forEach((p) => {
        if (p.slug) slugs.push(p.slug);
        if (p.id) slugs.push(String(p.id));
        if (p.name) {
          const nameSlug = p.name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
          slugs.push(nameSlug);
        }
      });
      return Array.from(new Set([...slugs, ...defaultSlugs])).map((slug) => ({ slug }));
    }
  } catch {
    // Ignore error
  }

  return defaultSlugs.map((slug) => ({ slug }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  // 1. Ultra-fast direct query by slug OR id indexed in Supabase (~15ms)
  let product: Product | null = null;
  const { data: directProduct } = await supabase
    .from("products")
    .select("*")
    .or(`slug.eq.${slug},id.eq.${slug}`)
    .maybeSingle();

  product = directProduct;

  // Fallback: match by generated slug from product name if slug column in DB is unpopulated
  if (!product) {
    const { data: allProducts } = await supabase
      .from("products")
      .select("*");

    if (allProducts) {
      product =
        allProducts.find((p) => {
          if (!p.name) return false;
          const nameSlug = p.name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
          return nameSlug === slug.toLowerCase();
        }) || null;
    }
  }

  if (!product) {
    notFound();
  }

  // 2. Fetch related brand logos efficiently
  const { data: relatedProducts } = await supabase
    .from("products")
    .select("brand, image_url")
    .eq("is_active", true);

  // Extract unique brands for this product category or catalog
  const categoryBrandsMap = new Map<string, string>();
  if (relatedProducts) {
    relatedProducts.forEach((p) => {
      if (p.brand && p.brand.trim() !== "") {
        categoryBrandsMap.set(p.brand.trim(), p.image_url);
      }
    });
  }

  // Determine brand logos to display: custom brand_logos if set, or gathered brand cards
  const customLogos: string[] = product.brand_logos || [];
  const brandList = Array.from(categoryBrandsMap.entries());

  // Default brand description fallback if not set in DB
  const defaultBrandDescription = `Explore our premium collection of ${product.name} from top industry-leading brands. Engineered to withstand extreme structural conditions and provide superior durability, our ${product.name} range ensures the long-term stability of your construction projects. Choose reliability, certified compliance, and peak performance with PROSTEELS.`;

  const finalBrandDescription = product.brand_description || defaultBrandDescription;

  return (
    <main className="min-h-screen bg-zinc-900 text-white selection:bg-amber-500 selection:text-black">
      
      {/* =========================================================
          SECTION 1: PRODUCT SHOWCASE HERO (Dark Minimal Theme - Screenshot 1)
      ========================================================= */}
      <section className="relative pt-24 sm:pt-38 pb-16 sm:pb-20 bg-[#1e1e1e] border-b border-zinc-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Back Navigation Link */}
          <div>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-amber-500 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products Catalog
            </Link>
          </div>

          {/* Top Showcase Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Side: Product Image Card (Screenshot 1 Style) */}
            <div className="md:col-span-5 lg:col-span-5 flex justify-center">
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl bg-zinc-100 p-8  shadow-2xl flex items-center justify-center">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Right Side: Product Details */}
            <div className="md:col-span-7 lg:col-span-7 space-y-5">
              
              {/* Category & Brand Badges */}
              <div className="flex flex-wrap gap-2">
                {product.category && (
                  <span className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 border border-amber-500/20">
                    {product.category}
                  </span>
                )}
                {product.brand && (
                  <span className="rounded-full bg-zinc-800 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-300 border border-zinc-700">
                    Brand: {product.brand}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {product.name}
              </h1>

              {/* Main Description */}
              {product.description && (
                <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl font-normal">
                  {product.description}
                </p>
              )}

              {/* Availability Indicator */}
              <div className="flex items-center gap-2 pt-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-semibold text-emerald-400">
                  Available in Stock & Custom Orders
                </span>
              </div>

              {/* Inquiry Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/get-a-quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all"
                >
                  Inquire & Get Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hi PROSTEELS, I am interested in inquiring about ${product.name}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/80 px-6 py-3.5 text-sm font-bold text-white hover:bg-zinc-800 transition-all"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  WhatsApp Inquiry
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          SECTION 2: TOP BRANDS FOR [PRODUCT] (Clean White Theme - Screenshot 2)
      ========================================================= */}
      <section className="bg-white text-zinc-900 py-16 sm:py-24 border-t border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Heading & Brand Logos Grid */}
            <div className="lg:col-span-6 space-y-8">
              


              {/* Brand Logos / Cards Grid */}
              {(() => {
                const totalLogos = customLogos.length > 0 ? customLogos.length : brandList.length;
                const gridColsClass = 
                  totalLogos === 1 
                    ? "grid-cols-1 max-w-md lg:max-w-lg" 
                    : totalLogos === 2 
                    ? "grid-cols-1 sm:grid-cols-2" 
                    : "grid-cols-2 sm:grid-cols-3";
                const aspectClass = totalLogos === 1 ? "aspect-[16/9] sm:aspect-[16/8] p-6 sm:p-8" : "aspect-[16/10] p-3 sm:p-4";

                return (
                  <div className={`grid gap-4 sm:gap-6 ${gridColsClass}`}>
                    {customLogos.length > 0 ? (
                      customLogos.map((logoUrl, idx) => (
                        <div
                          key={idx}
                          className={`group relative ${aspectClass} overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white shadow-xs hover:shadow-lg hover:border-red-500/40 transition-all flex items-center justify-center`}
                        >
                          <Image
                            src={logoUrl}
                            alt={`Brand ${idx + 1}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-contain p-3 sm:p-5 transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      ))
                    ) : brandList.length > 0 ? (
                      brandList.map(([brandName, brandImg], idx) => (
                        <div
                          key={idx}
                          className={`group relative ${aspectClass} overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white shadow-xs hover:shadow-lg hover:border-red-500/40 transition-all flex flex-col items-center justify-center text-center`}
                        >
                          {brandImg ? (
                            <Image
                              src={brandImg}
                              alt={brandName}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-contain p-3 sm:p-5 transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center p-4">
                              <Award className="h-8 w-8 text-red-600 mb-2" />
                              <span className="text-sm sm:text-base font-bold text-zinc-800 uppercase tracking-wider">
                                {brandName}
                              </span>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="col-span-full rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                          Certified Industrial Grade Supply
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

            </div>

            {/* Right Column: Detailed Brand Overview Description */}
            <div className="lg:col-span-6 space-y-4 pl-0 lg:pl-6 border-l-0 lg:border-l border-zinc-100">
              <p className="text-base sm:text-lg leading-relaxed text-zinc-600 font-normal whitespace-pre-line">
                {finalBrandDescription}
              </p>

              <div className="pt-4 flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 bg-zinc-100 px-3.5 py-2 rounded-lg border border-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ISO Certified Quality
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 bg-zinc-100 px-3.5 py-2 rounded-lg border border-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-amber-600" />
                  Direct Manufacturer Supply
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

