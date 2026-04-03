-- =====================================================
-- MOMOA INVESTMENTS - DATABASE SCHEMA
-- Run this in your Supabase SQL Editor
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- PROFILES TABLE (extends auth.users)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  portfolio_value NUMERIC DEFAULT 0,
  portfolio_change NUMERIC DEFAULT 0,
  total_invested NUMERIC DEFAULT 0,
  available_balance NUMERIC DEFAULT 0,
  dashboard_message TEXT DEFAULT NULL,
  is_admin BOOLEAN DEFAULT FALSE
);

-- =====================================================
-- KYC TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.kyc_submissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  date_of_birth TEXT NOT NULL,
  address TEXT NOT NULL,
  id_type TEXT NOT NULL,
  id_number TEXT NOT NULL,
  id_image_url TEXT,
  selfie_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  admin_note TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ
);

-- =====================================================
-- STOCK HOLDINGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.stock_holdings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  shares NUMERIC DEFAULT 0,
  purchase_price NUMERIC DEFAULT 0,
  current_price NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- STOCK PRICES TABLE (admin controls)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.stock_prices (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  company_name TEXT NOT NULL UNIQUE,
  current_price NUMERIC NOT NULL,
  price_change NUMERIC DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES public.profiles(id)
);

-- Insert default stock prices
INSERT INTO public.stock_prices (company_name, current_price, price_change) VALUES
  ('Mananalu Water', 1375, 2.5),
  ('Pride of Gypsies', 6250, -1.2),
  ('On the Roam', 2750, 3.8),
  ('Grey Door Ltd', 7500, 0.5),
  ('Rockrose & Cedar', 2125, 1.1),
  ('Kona Kai Brewing Co', 3750, -0.8),
  ('Moana Apparel', 1875, 4.2),
  ('Pacific Ventures', 5000, 2.0)
ON CONFLICT (company_name) DO NOTHING;

-- =====================================================
-- PURCHASE REQUESTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.purchase_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  company_name TEXT NOT NULL,
  shares_requested NUMERIC DEFAULT 1,
  price_per_share NUMERIC NOT NULL,
  total_amount NUMERIC NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'contacted')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

-- Profiles: users can read/update their own
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

CREATE POLICY "Admins can update all profiles" ON public.profiles
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- KYC: users see own, admins see all
ALTER TABLE public.kyc_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own KYC" ON public.kyc_submissions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own KYC" ON public.kyc_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all KYC" ON public.kyc_submissions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- Stock prices: public read, admin write
ALTER TABLE public.stock_prices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view stock prices" ON public.stock_prices
  FOR SELECT USING (TRUE);

CREATE POLICY "Admins can update stock prices" ON public.stock_prices
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- Stock holdings: users see own, admins see all
ALTER TABLE public.stock_holdings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own holdings" ON public.stock_holdings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins full access to holdings" ON public.stock_holdings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- Purchase requests
ALTER TABLE public.purchase_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own requests" ON public.purchase_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert requests" ON public.purchase_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins full access to requests" ON public.purchase_requests
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = TRUE)
  );

-- =====================================================
-- FUNCTION: auto-create profile on signup
-- =====================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Trigger for new users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- STORAGE BUCKETS for KYC images
-- =====================================================
-- Run these in the Supabase dashboard > Storage > Create bucket:
-- Bucket name: kyc-documents
-- Public: false
-- Allowed MIME types: image/jpeg, image/png, image/webp

-- =====================================================
-- MAKE YOURSELF ADMIN (run after signing up)
-- Replace 'your-email@example.com' with your email
-- =====================================================
-- UPDATE public.profiles SET is_admin = TRUE 
-- WHERE email = 'your-email@example.com';
