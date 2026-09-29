export interface Product {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ProductPortfolioData {
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  cta: {
    label: string;
    href: string;
  };
}

export const productPortfolioData: ProductPortfolioData = {
  eyebrow: "PRODUCT PORTFOLIO",

  title: "Comprehensive Steel & Building Materials",

  description:
    "ProSteels offers a comprehensive range of quality steel and building materials to support construction, infrastructure, industrial, and commercial projects.",

  products: [
    {
      id: "01",
      title: "GP Pipes",
      category: "CONSTRUCTION MATERIALS",
      description:
        "High-quality Galvanized (GP) Pipes supplied for residential, commercial, and industrial applications, offering excellent corrosion resistance, durability, and reliable performance for structural, fabrication, and general-purpose requirements.",
      image: "/images/product/GPpipes.webp",
      alt: "Galvanized GP Pipes for Construction and Industrial Applications",
    },
    {
      id: "02",
      title: "TMT Bars",
      category: "CONSTRUCTION MATERIALS",
      description:
        "High-quality TMT bars supplied for residential, commercial, and industrial construction projects, offering strength, durability, and reliable performance for all your building requirements.",
      image: "/images/product/bar.webp",
      alt: "TMT Bars for Construction",
    },
    {
      id: "03",
      title: "MS I-Beam",
      category: "STRUCTURAL STEEL",
      description:
        "High-quality MS I-Beams designed to provide excellent strength, stability, and load-bearing capacity for structural construction, industrial buildings, fabrication, and infrastructure projects.",
      image: "/images/product/ms.webp",
      alt: "MS I-Beam Structural Steel",
    },
    {
      id: "04",
      title: "Roofing Sheets",
      category: "BUILDING MATERIALS",
      description:
        "Quality roofing sheets supplied for residential, commercial, industrial, and agricultural projects, offering durable and reliable roofing solutions for a wide range of building requirements.",
      image: "/images/product/roofing.webp",
      alt: "Roofing Sheets for Building and Industrial Applications",
    },
  ],

  cta: {
    label: "Explore Our Products",
    href: "/products",
  },
};