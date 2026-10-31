/* eslint-disable @typescript-eslint/no-empty-object-type */
// export interface HeroSlide {
//   id: string;
//   title: string;
//   subtitle: string | null;
//   description: string | null;
//   image_url: string;
//   button_text: string | null;
//   button_link: string | null;
//   display_order: number;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
// }

// export interface Product {
//   id: string;
//   name: string;
//   slug: string;
//   brand: string | null;
//   category: string | null;
//   description: string | null;
//   brand_description?: string | null;
//   brand_logos?: string[] | null;
//   image_url: string;
//   is_active: boolean;
//   display_order: number;
//   created_at: string;
//   updated_at: string;
// }

// export interface ContactSettings {
//   id: string;
//   phone: string | null;
//   whatsapp: string | null;
//   email: string | null;
//   address: string | null;
//   map_url: string | null;
//   working_hours: string | null;
//   description: string | null;
//   instagram_url: string | null;
//   facebook_url: string | null;
//   youtube_url: string | null;
//   linkedin_url: string | null;
//   is_singleton?: boolean;
//   updated_at: string;
// }

// export interface Database {
//   public: {
//     Tables: {
//       hero_slides: {
//         Row: HeroSlide;
//         Insert: Omit<HeroSlide, 'id' | 'created_at' | 'updated_at'> & {
//           id?: string;
//           created_at?: string;
//           updated_at?: string;
//         };
//         Update: Partial<HeroSlide>;
//         Relationships: [];
//       };
//       products: {
//         Row: Product;
//         Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'> & {
//           id?: string;
//           created_at?: string;
//           updated_at?: string;
//         };
//         Update: Partial<Product>;
//         Relationships: [];
//       };
//       contact_settings: {
//         Row: ContactSettings;
//         Insert: Omit<ContactSettings, 'id' | 'updated_at'> & {
//           id?: string;
//           updated_at?: string;
//         };
//         Update: Partial<ContactSettings>;
//         Relationships: [];
//       };
//     };
//     // eslint-disable-next-line @typescript-eslint/no-empty-object-type
//     Views: {};
//     // eslint-disable-next-line @typescript-eslint/no-empty-object-type
//     Functions: {};
//     // eslint-disable-next-line @typescript-eslint/no-empty-object-type
//     Enums: {};
//   };
// }

export interface ContactBranch {
  id: string;
  branch_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  map_url: string;
  working_hours: string;
  branch_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  image_url: string;
  mobile_image_url?: string | null;
  button_text: string | null;
  button_link: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  category: string | null;
  description: string | null;
  brand_description?: string | null;
  brand_logos?: string[] | null;
  image_url: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactSettings {
  id: string;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  map_url: string | null;
  working_hours: string | null;
  description: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  linkedin_url: string | null;
  nse_label?: string | null;
  nse_value?: string | null;
  bse_label?: string | null;
  bse_value?: string | null;
  revenue_label?: string | null;
  revenue_value?: string | null;
  is_singleton?: boolean;
  updated_at: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  branch: string;
  message: string;
  created_at: string;
}

export interface GetQuoteInquiry {
  id: string;
  branch: string;
  customer_name: string;
  phone: string;
  email?: string | null;
  product: string;
  quantity?: string | null;
  delivery_location?: string | null;
  urgency?: string | null;
  preferred_contact?: string | null;
  message: string;
  status?: string;
  created_at?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  rating: number;
  review: string;
  image_url: string;
  gender?: "male" | "female" | string;
  display_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Database {
  public: {
    Tables: {
      hero_slides: {
        Row: HeroSlide;
        Insert: Omit<
          HeroSlide,
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<HeroSlide>;
        Relationships: [];
      };

      products: {
        Row: Product;
        Insert: Omit<
          Product,
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Product>;
        Relationships: [];
      };

      contact_settings: {
        Row: ContactSettings;
        Insert: Omit<
          ContactSettings,
          "id" | "updated_at"
        > & {
          id?: string;
          updated_at?: string;
        };
        Update: Partial<ContactSettings>;
        Relationships: [];
      };

      contact_branches: {
        Row: ContactBranch;
        Insert: Omit<
          ContactBranch,
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<ContactBranch>;
        Relationships: [];
      };

      contact_inquiries: {
        Row: ContactInquiry;
        Insert: Omit<
          ContactInquiry,
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<ContactInquiry>;
        Relationships: [];
      };

      get_quote_inquiries: {
        Row: GetQuoteInquiry;
        Insert: Omit<
          GetQuoteInquiry,
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<GetQuoteInquiry>;
        Relationships: [];
      };
    };

    Views: {};

    Functions: {};

    Enums: {};
  };
}