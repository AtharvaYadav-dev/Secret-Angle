import { supabase } from "@/lib/supabase";

/**
 * Generates a 4-digit OTP for food handover.
 */
export const generateHandoverOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

/**
 * Verifies the OTP and initiates the pickup.
 */
export const verifyHandoverOTP = async (postId: string, enteredOTP: string, correctOTP: string) => {
  if (enteredOTP === correctOTP) {
    const { error } = await supabase
      .from('donations')
      .update({
        status: 'in_transit',
        picked_up_at: new Date().toISOString()
      })
      .eq('id', postId);

    if (error) throw error;
    return true;
  }
  return false;
};

/**
 * Confirms delivery and rewards the volunteer with XP.
 */
export const confirmSlumDelivery = async (postId: string, volunteerId: string, proofUrl?: string) => {
  // 1. Mark donation as delivered
  const { error: donationError } = await supabase
    .from('donations')
    .update({
      status: 'delivered',
      delivered_at: new Date().toISOString(),
      ...(proofUrl && { photo_url: proofUrl })
    })
    .eq('id', postId);

  if (donationError) throw donationError;

  // 2. Reward the volunteer (XP system: +50 XP per delivery)
  const { data: profile, error: profileFetchError } = await supabase
    .from('profiles')
    .select('xp, level')
    .eq('id', volunteerId)
    .single();

  if (!profileFetchError && profile) {
    const newXP = (profile.xp || 0) + 50;
    const newLevel = Math.floor(newXP / 500) + 1;
    
    await supabase
      .from('profiles')
      .update({
        xp: newXP,
        level: newLevel
      })
      .eq('id', volunteerId);
  }

  return true;
};
