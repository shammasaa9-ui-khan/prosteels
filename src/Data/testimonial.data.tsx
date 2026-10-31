// DATA/HomeData/Testimonial.Data.tsx

export interface Testimonial {
  name: string;
  company: string;
  rating: number;
  review: string;
  image: string;
  gender?: "male" | "female" | string;
}

export const DEFAULT_MALE_AVATAR =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><rect width='128' height='128' rx='64' fill='%2318181b'/><circle cx='64' cy='46' r='22' fill='%23f59e0b'/><path d='M 28 108 C 28 84, 42 74, 64 74 C 86 74, 100 84, 100 108 Z' fill='%23f59e0b'/></svg>";

export const DEFAULT_FEMALE_AVATAR =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><rect width='128' height='128' rx='64' fill='%2318181b'/><path d='M 38 46 C 38 26, 90 26, 90 46 C 90 58, 86 68, 86 68 C 80 54, 76 42, 64 42 C 52 42, 48 54, 42 68 C 42 68, 38 58, 38 46 Z' fill='%23ec4899'/><circle cx='64' cy='48' r='20' fill='%23f59e0b'/><path d='M 28 108 C 28 84, 42 74, 64 74 C 86 74, 100 84, 100 108 Z' fill='%23f59e0b'/></svg>";

export function getTestimonialAvatar(
  imageUrl?: string | null,
  gender?: string | null,
  name?: string | null
): string {
  if (imageUrl && imageUrl.trim() && !imageUrl.includes("unsplash.com/photo-1507003211169")) {
    return imageUrl;
  }

  const isFemale =
    gender === "female" ||
    (name &&
      /(fathima|beevi|lady|female|woman|miss|mrs|priya|lakshmi|anitha|devi|sree|mary|fatima|aisha|khadeeja|zainab)/i.test(
        name
      ));

  return isFemale ? DEFAULT_FEMALE_AVATAR : DEFAULT_MALE_AVATAR;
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
