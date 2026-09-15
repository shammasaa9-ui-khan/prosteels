import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export const footerData = {
  products: [
    { title: "TMT Bars", href: "#" },
    { title: "Steel Pipes", href: "#" },
    { title: "Structural Steel", href: "#" },
    { title: "Roofing Sheets", href: "#" },
    { title: "GI Sheets", href: "#" },
    { title: "Accessories", href: "#" },
  ],

  company: [
    { title: "About Us", href: "#" },
    { title: "Our Branches", href: "#" },
    { title: "Why Prosteels", href: "#" },
    { title: "Quality Assurance", href: "#" },
    { title: "Careers", href: "#" },
    { title: "Contact Us", href: "#" },
  ],

  support: [
    { title: "FAQs", href: "#" },
    { title: "Delivery Information", href: "#" },
    { title: "Return & Refund", href: "#" },
    { title: "Terms & Conditions", href: "#" },
    { title: "Privacy Policy", href: "#" },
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
      href: "#",
      icon: FaFacebookF,
    },
    {
      label: "Instagram",
      href: "#",
      icon: FaInstagram,
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: FaLinkedinIn,
    },
    {
      label: "YouTube",
      href: "#",
      icon: FaYoutube,
    },
  ],

  copyright: "© 2026 Prosteels. All rights reserved.",

  whatsapp: "https://wa.me/919747973134",
};