-- Migration SQL for "get_quote_inquiries" table in Supabase

CREATE TABLE IF NOT EXISTS public.get_quote_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  product TEXT NOT NULL,
  quantity TEXT,
  delivery_location TEXT,
  urgency TEXT,
  preferred_contact TEXT DEFAULT 'WhatsApp',
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for efficient filtering and admin queries
CREATE INDEX IF NOT EXISTS idx_get_quote_inquiries_branch ON public.get_quote_inquiries(branch);
CREATE INDEX IF NOT EXISTS idx_get_quote_inquiries_status ON public.get_quote_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_get_quote_inquiries_created_at ON public.get_quote_inquiries(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.get_quote_inquiries ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Allow anyone to INSERT an inquiry
DROP POLICY IF EXISTS "Allow public insert on get_quote_inquiries" ON public.get_quote_inquiries;
CREATE POLICY "Allow public insert on get_quote_inquiries" 
  ON public.get_quote_inquiries 
  FOR INSERT 
  TO public 
  WITH CHECK (true);

-- RLS Policy: Only authenticated admin users can SELECT inquiries
DROP POLICY IF EXISTS "Allow authenticated select on get_quote_inquiries" ON public.get_quote_inquiries;
CREATE POLICY "Allow authenticated select on get_quote_inquiries" 
  ON public.get_quote_inquiries 
  FOR SELECT 
  TO authenticated 
  USING (true);

-- RLS Policy: Only authenticated admin users can UPDATE inquiries
DROP POLICY IF EXISTS "Allow authenticated update on get_quote_inquiries" ON public.get_quote_inquiries;
CREATE POLICY "Allow authenticated update on get_quote_inquiries" 
  ON public.get_quote_inquiries 
  FOR UPDATE 
  TO authenticated 
  USING (true);

-- RLS Policy: Only authenticated admin users can DELETE inquiries
DROP POLICY IF EXISTS "Allow authenticated delete on get_quote_inquiries" ON public.get_quote_inquiries;
CREATE POLICY "Allow authenticated delete on get_quote_inquiries" 
  ON public.get_quote_inquiries 
  FOR DELETE 
  TO authenticated 
  USING (true);
