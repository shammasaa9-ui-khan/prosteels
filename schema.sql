-- Supabase Database Schema and Policies for Prosteels

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =========================================================================
-- 1. HERO SLIDES TABLE
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.hero_slides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    image_url TEXT NOT NULL,
    mobile_image_url TEXT,
    button_text TEXT,
    button_link TEXT,
    display_order INTEGER DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.hero_slides ADD COLUMN IF NOT EXISTS mobile_image_url TEXT;

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_hero_slides_updated_at ON public.hero_slides;
CREATE TRIGGER update_hero_slides_updated_at 
    BEFORE UPDATE ON public.hero_slides 
    FOR EACH ROW 
    EXECUTE PROCEDURE update_updated_at_column();

-- Indexes for hero_slides
CREATE INDEX IF NOT EXISTS hero_slides_is_active_idx ON public.hero_slides(is_active);
CREATE INDEX IF NOT EXISTS hero_slides_display_order_idx ON public.hero_slides(display_order);

-- Enable RLS
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Allow public read-only of active hero slides" ON public.hero_slides;
CREATE POLICY "Allow public read-only of active hero slides" 
    ON public.hero_slides 
    FOR SELECT 
    USING (is_active = TRUE);

DROP POLICY IF EXISTS "Allow authenticated admin full access to hero slides" ON public.hero_slides;
CREATE POLICY "Allow authenticated admin full access to hero slides" 
    ON public.hero_slides 
    FOR ALL 
    TO authenticated 
    USING (TRUE) 
    WITH CHECK (TRUE);


-- =========================================================================
-- 2. PRODUCTS TABLE
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    brand TEXT,
    category TEXT,
    description TEXT,
    image_url TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_products_updated_at ON public.products;
CREATE TRIGGER update_products_updated_at 
    BEFORE UPDATE ON public.products 
    FOR EACH ROW 
    EXECUTE PROCEDURE update_updated_at_column();

-- Indexes for products
CREATE INDEX IF NOT EXISTS products_is_active_idx ON public.products(is_active);
CREATE INDEX IF NOT EXISTS products_display_order_idx ON public.products(display_order);
CREATE INDEX IF NOT EXISTS products_category_idx ON public.products(category);
CREATE INDEX IF NOT EXISTS products_brand_idx ON public.products(brand);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Allow public read-only of active products" ON public.products;
CREATE POLICY "Allow public read-only of active products" 
    ON public.products 
    FOR SELECT 
    USING (is_active = TRUE);

DROP POLICY IF EXISTS "Allow authenticated admin full access to products" ON public.products;
CREATE POLICY "Allow authenticated admin full access to products" 
    ON public.products 
    FOR ALL 
    TO authenticated 
    USING (TRUE) 
    WITH CHECK (TRUE);


-- =========================================================================
-- 3. CONTACT SETTINGS TABLE
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.contact_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone TEXT,
    whatsapp TEXT,
    email TEXT,
    address TEXT,
    map_url TEXT,
    working_hours TEXT,
    description TEXT,
    instagram_url TEXT,
    facebook_url TEXT,
    youtube_url TEXT,
    linkedin_url TEXT,
    is_singleton BOOLEAN DEFAULT TRUE UNIQUE CHECK (is_singleton),
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_contact_settings_updated_at ON public.contact_settings;
CREATE TRIGGER update_contact_settings_updated_at 
    BEFORE UPDATE ON public.contact_settings 
    FOR EACH ROW 
    EXECUTE PROCEDURE update_updated_at_column();

-- Enable RLS
ALTER TABLE public.contact_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Allow public read-only of contact settings" ON public.contact_settings;
CREATE POLICY "Allow public read-only of contact settings" 
    ON public.contact_settings 
    FOR SELECT 
    USING (TRUE);

DROP POLICY IF EXISTS "Allow authenticated admin full access to contact settings" ON public.contact_settings;
CREATE POLICY "Allow authenticated admin full access to contact settings" 
    ON public.contact_settings 
    FOR ALL 
    TO authenticated 
    USING (TRUE) 
    WITH CHECK (TRUE);

-- Insert initial empty contact settings row if not exists
INSERT INTO public.contact_settings (id, phone, email, address, working_hours, description)
VALUES ('d1a0e10e-8f2c-47b8-86d7-83214470bc90', '+1 (555) 123-4567', 'info@prosteels.com', '123 Steel Works Rd, Industrial Zone', 'Mon - Fri: 8:00 AM - 5:00 PM', 'Premium steel solutions for construction and manufacturing.')
ON CONFLICT (is_singleton) DO NOTHING;


-- =========================================================================
-- 7. COMPANY STATS TABLE  (home-page banner: Years, Customers, etc.)
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.company_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    stat1_number  INTEGER DEFAULT 6   NOT NULL,
    stat1_suffix  TEXT    DEFAULT '+'  NOT NULL,
    stat1_label   TEXT    DEFAULT 'Years of Experience' NOT NULL,

    stat2_number  INTEGER DEFAULT 250  NOT NULL,
    stat2_suffix  TEXT    DEFAULT '+'  NOT NULL,
    stat2_label   TEXT    DEFAULT 'Happy Customers' NOT NULL,

    stat3_number  INTEGER DEFAULT 6   NOT NULL,
    stat3_suffix  TEXT    DEFAULT '+'  NOT NULL,
    stat3_label   TEXT    DEFAULT 'Major Categories' NOT NULL,

    stat4_number  INTEGER DEFAULT 3   NOT NULL,
    stat4_suffix  TEXT    DEFAULT ''   NOT NULL,
    stat4_label   TEXT    DEFAULT 'Branches in Kerala' NOT NULL,

    stat5_number  INTEGER DEFAULT 1000 NOT NULL,
    stat5_suffix  TEXT    DEFAULT '+'  NOT NULL,
    stat5_label   TEXT    DEFAULT 'Orders Delivered' NOT NULL,

    stat6_number  INTEGER DEFAULT 100  NOT NULL,
    stat6_suffix  TEXT    DEFAULT '%'  NOT NULL,
    stat6_label   TEXT    DEFAULT 'Customer Satisfaction' NOT NULL,

    is_singleton  BOOLEAN DEFAULT TRUE UNIQUE CHECK (is_singleton),
    updated_at    TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger
DROP TRIGGER IF EXISTS update_company_stats_updated_at ON public.company_stats;
CREATE TRIGGER update_company_stats_updated_at
    BEFORE UPDATE ON public.company_stats
    FOR EACH ROW
    EXECUTE PROCEDURE update_updated_at_column();

-- Enable RLS
ALTER TABLE public.company_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read-only of company stats" ON public.company_stats;
CREATE POLICY "Allow public read-only of company stats"
    ON public.company_stats FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Allow authenticated admin full access to company stats" ON public.company_stats;
CREATE POLICY "Allow authenticated admin full access to company stats"
    ON public.company_stats FOR ALL TO authenticated
    USING (TRUE) WITH CHECK (TRUE);

-- Seed default row
INSERT INTO public.company_stats (is_singleton)
VALUES (TRUE)
ON CONFLICT (is_singleton) DO NOTHING;


-- =========================================================================
-- 4. SUPABASE STORAGE BUCKETS & POLICIES
-- =========================================================================

-- Enable storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES ('hero-images', 'hero-images', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('testimonial-images', 'testimonial-images', TRUE)
ON CONFLICT (id) DO NOTHING;

-- RLS policies for storage objects
DROP POLICY IF EXISTS "Allow public select on images" ON storage.objects;
CREATE POLICY "Allow public select on images"
    ON storage.objects FOR SELECT
    USING (bucket_id IN ('hero-images', 'product-images', 'testimonial-images'));

DROP POLICY IF EXISTS "Allow admin full access to images" ON storage.objects;
CREATE POLICY "Allow admin full access to images"
    ON storage.objects FOR ALL
    TO authenticated
    USING (bucket_id IN ('hero-images', 'product-images', 'testimonial-images'))
    WITH CHECK (bucket_id IN ('hero-images', 'product-images', 'testimonial-images'));


-- =========================================================================
-- 5. CONTACT INQUIRIES TABLE
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    branch TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Allow public to insert contact inquiries" ON public.contact_inquiries;
CREATE POLICY "Allow public to insert contact inquiries" 
    ON public.contact_inquiries 
    FOR INSERT 
    WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow public and admin read contact inquiries" ON public.contact_inquiries;
CREATE POLICY "Allow public and admin read contact inquiries" 
    ON public.contact_inquiries 
    FOR SELECT 
    USING (TRUE);

DROP POLICY IF EXISTS "Allow public and admin delete contact inquiries" ON public.contact_inquiries;
CREATE POLICY "Allow public and admin delete contact inquiries" 
    ON public.contact_inquiries 
    FOR DELETE 
    USING (TRUE);


-- =========================================================================
-- 6. TESTIMONIALS TABLE
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    rating INTEGER DEFAULT 5 NOT NULL,
    review TEXT NOT NULL,
    image_url TEXT,
    gender TEXT DEFAULT 'male',
    display_order INTEGER DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Allow public read-only of active testimonials" ON public.testimonials;
CREATE POLICY "Allow public read-only of active testimonials" 
    ON public.testimonials 
    FOR SELECT 
    USING (TRUE);

DROP POLICY IF EXISTS "Allow authenticated admin full access to testimonials" ON public.testimonials;
CREATE POLICY "Allow authenticated admin full access to testimonials" 
    ON public.testimonials 
    FOR ALL 
    TO authenticated 
    USING (TRUE) 
    WITH CHECK (TRUE);


