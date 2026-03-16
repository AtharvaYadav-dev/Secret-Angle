-- Enable PostGIS for geography types
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT CHECK (role IN ('donor', 'volunteer')) NOT NULL,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  last_location GEOGRAPHY(POINT, 4326),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Create Donations table
CREATE TABLE IF NOT EXISTS public.donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  donor_id UUID REFERENCES public.profiles(id) NOT NULL,
  food_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 10),
  category TEXT CHECK (category IN ('hot', 'cold', 'ambient')) NOT NULL,
  is_veg BOOLEAN DEFAULT TRUE,
  storage_temp TEXT,
  expiry_time INTEGER NOT NULL, -- in hours
  pickup_address TEXT NOT NULL,
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'claimed', 'in_transit', 'delivered')),
  claimant_id UUID REFERENCES public.profiles(id),
  otp TEXT,
  photo_url TEXT,
  posted_at TIMESTAMPTZ DEFAULT NOW(),
  claimed_at TIMESTAMPTZ,
  picked_up_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ
);

-- Enable RLS on donations
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available donations"
ON public.donations FOR SELECT USING (status = 'available');

CREATE POLICY "Donors can view their own postings"
ON public.donations FOR SELECT USING (donor_id = auth.uid());

CREATE POLICY "Claimants can view their claimed missions"
ON public.donations FOR SELECT USING (claimant_id = auth.uid());

CREATE POLICY "Donors can insert their own donations"
ON public.donations FOR INSERT WITH CHECK (donor_id = auth.uid());

-- Atomic Claiming Function
CREATE OR REPLACE FUNCTION claim_donation(d_id UUID, v_id UUID)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  -- Start Transaction logic is handled by Postgres by default in functions
  IF EXISTS (SELECT 1 FROM public.donations WHERE id = d_id AND status = 'available') THEN
    UPDATE public.donations
    SET 
      status = 'claimed',
      claimant_id = v_id,
      claimed_at = NOW(),
      otp = LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0')
    WHERE id = d_id;
    
    RETURN json_build_object('success', true, 'message', 'Donation claimed successfully');
  ELSE
    RETURN json_build_object('success', false, 'message', 'Donation already claimed or unavailable');
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get nearby donations with distance
CREATE OR REPLACE FUNCTION get_nearby_donations(user_lat FLOAT, user_lng FLOAT)
RETURNS TABLE (
  id UUID,
  donor_id UUID,
  food_name TEXT,
  quantity INTEGER,
  category TEXT,
  is_veg BOOLEAN,
  pickup_address TEXT,
  status TEXT,
  posted_at TIMESTAMPTZ,
  distance_meters FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    d.id, 
    d.donor_id, 
    d.food_name, 
    d.quantity, 
    d.category, 
    d.is_veg, 
    d.pickup_address, 
    d.status, 
    d.posted_at,
    ST_DistanceSphere(d.location::geometry, ST_MakePoint(user_lng, user_lat)::geometry) AS distance_meters
  FROM public.donations d
  WHERE d.status = 'available'
  ORDER BY distance_meters ASC;
END;
$$ LANGUAGE plpgsql STABLE;

-- Function for real-time impact stats
CREATE OR REPLACE FUNCTION get_impact_stats()
RETURNS TABLE (
  total_meals BIGINT,
  total_co2 FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COALESCE(SUM(quantity), 0) as total_meals,
    COALESCE(SUM(quantity), 0) * 2.5 as total_co2 -- 2.5kg CO2 per meal (estimate)
  FROM public.donations
  WHERE status = 'delivered';
END;
$$ LANGUAGE plpgsql STABLE;
