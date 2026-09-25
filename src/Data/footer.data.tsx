import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export const footerData = {
  products: [
    { title: "TMT Bars", href: "/product" },
    { title: "Steel Pipes", href: "/product" },
    { title: "Structural Steel", href: "/product" },
    { title: "Roofing Sheets", href: "/product" },
    { title: "GI Sheets", href: "/product" },
    { title: "Accessories", href: "/product" },
  ],

  company: [
    { title: "About Us", href: "/about" },
    { title: "Our Branches", href: "/contact" },
    { title: "Why Prosteels", href: "/#why-prosteels" },
    { title: "Quality Assurance", href: "/about#quality" },
    { title: "Careers", href: "/contact" },
    { title: "Contact Us", href: "/contact" },
  ],

  support: [
    { title: "FAQs", href: "/#faqs" },
    { title: "Delivery Information", href: "/contact" },
    { title: "Return & Refund", href: "/contact" },
    { title: "Terms & Conditions", href: "/contact" },
    { title: "Privacy Policy", href: "/contact" },
  ],

  contact: {
    phone: {
      value: "+91 9747973134",
      href: "tel:+919747973134",
    },

    email: {
      value: "info@prosteels.com",
      href: "mailto:info@prosteels.com",
    },

    branches: [
      {
        name: "Chattiparamba",
        map_url: "https://maps.google.com/?q=Chattiparamba+Malappuram+Kerala",
      },
      {
        name: "Vengara",
        map_url: "https://maps.google.com/?q=Vengara+Malappuram+Kerala",
      },
      {
        name: "Nelloli",
        map_url: "https://maps.google.com/?q=Nelloli+Malappuram+Kerala",
      },
    ],
    locations: [
      "Chattiparamba",
      "Vengara",
      "Nelloli",
    ],
  },

  socialLinks: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/prosteels.in",
      icon: FaFacebookF,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/prosteels.in",
      icon: FaInstagram,
    },
  ],

  copyright: "© 2026 Prosteels. All rights reserved.",

  whatsapp: "https://wa.me/919747973134",
};