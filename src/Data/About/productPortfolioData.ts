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
      title: "TMT Bars & Cement",
      category: "CONSTRUCTION MATERIALS",
      description:
        "Essential construction materials supplied for residential, commercial, and structural building requirements.",
      image: "/images/product/bar.webp",
      alt: "TMT Bars and Cement",
    },

    {
      id: "02",
      title: "Steel Pipes & Tubes",
      category: "STEEL PRODUCTS",
      description:
        "A dependable range of steel pipes and tubes for construction, fabrication, infrastructure, and industrial applications.",
      image: "/images/product/Gipipe.webp",
      alt: "Steel Pipes and Tubes",
    },

    {
      id: "03",
      title: "Steel & Sheets",
      category: "STRUCTURAL MATERIALS",
      description:
        "Quality steel products and sheets supplied for structural, fabrication, commercial, and industrial requirements.",
      image: "/images/product/ms angles.png",
      alt: "Steel and Sheets",
    },

    {
      id: "04",
      title: "Roofing Sheets & V-Boards",
      category: "BUILDING MATERIALS",
      description:
        "Practical roofing and building materials supplied for residential, commercial, industrial, and agricultural projects.",
      image: "/images/product/roofing.webp",
      alt: "Roofing Sheets and V-Boards",
    },
  ],

  cta: {
    label: "Explore Our Products",
    href: "/products",
  },
};