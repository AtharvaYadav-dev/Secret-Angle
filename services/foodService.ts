import { supabase } from "@/lib/supabase";
import { Coordinates } from "./locationService";

export interface FoodPost {
  id?: string;
  donor_id: string;
  food_name: string;
  quantity: number;
  category: 'hot' | 'cold' | 'ambient';
  is_veg: boolean;
  location: Coordinates;
  expiry_time: number;
  status: 'available' | 'claimed' | 'in_transit' | 'delivered';
  posted_at?: string;
  claimant_id?: string;
  claimed_at?: string;
  pickup_address: string;
}

export const postSurplus = async (post: Omit<FoodPost, 'id' | 'status' | 'posted_at'>) => {
  const { data, error } = await supabase
    .from('donations')
    .insert({
      donor_id: post.donor_id,
      food_name: post.food_name,
      quantity: post.quantity,
      category: post.category,
      is_veg: post.is_veg,
      expiry_time: post.expiry_time,
      pickup_address: post.pickup_address,
      location: `POINT(${post.location.longitude} ${post.location.latitude})`,
      status: 'available'
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Atomic Claiming System (V5)
 * Uses Supabase RPC for atomic PostgreSQL function.
 */
export const claimFood = async (postId: string, volunteerId: string) => {
  const { data, error } = await supabase.rpc('claim_donation', {
    d_id: postId,
    v_id: volunteerId
  });

  if (error) throw error;
  if (!data.success) throw new Error(data.message);
  return data;
};

/**
 * Real-Time Feed for Volunteers (V5)
 * Combines PostGIS distance sorting with Supabase Realtime updates.
 */
export const subscribeToNearbyFood = (
  userLat: number, 
  userLng: number, 
  callback: (posts: any[]) => void
) => {
  // 1. Initial Fetch with Distance
  const fetchNearby = async () => {
    const { data, error } = await supabase.rpc('get_nearby_donations', {
      user_lat: userLat,
      user_lng: userLng
    });
    if (!error && data) {
      callback(data);
    }
  };

  fetchNearby();

  // 2. Real-time Subscription
  const channel = supabase
    .channel('donations_feed')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'donations' },
      () => {
        // Refetch on any change to ensure distance and sorting are correct
        fetchNearby();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};
