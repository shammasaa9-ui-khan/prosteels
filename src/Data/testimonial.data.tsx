// DATA/HomeData/Testimonial.Data.tsx

export interface Testimonial {
  name: string;
  company: string;
  rating: number;
  review: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Muhammed Ali",
    company: "Ali Constructions, Chatipparamba",
    rating: 5,
    review:
      "Prosteels has been our go-to supplier for structural steel and TMT bars since 2020. Their quality is top-notch and delivery is always on schedule.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Anil Kumar",
    company: "Kumar Builders, Vengara",
    rating: 5,
    review:
      "Exceptional service and genuine pricing. Their roofing sheets and GI pipes are superior quality. Highly recommended for commercial and residential projects.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Fathima Beevi",
    company: "Home Owner, Nellyoli",
    rating: 5,
    review:
      "Buying building materials for our new home was hassle-free thanks to their expert guidance and prompt delivery right to the site.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Rahul Menon",
    company: "Structural Engineer",
    rating: 5,
    review:
      "The consistency in quality for brands like JSW and Tata Steel supplied by Prosteels makes them an absolute industry leader in the region.",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop",
  },
];
