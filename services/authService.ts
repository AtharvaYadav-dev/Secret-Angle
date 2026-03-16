import { supabase } from "@/lib/supabase";

export type UserRole = 'donor' | 'volunteer';

export interface UserProfile {
  uid: string;
  name: string;
  role: UserRole;
  email: string;
  xp?: number;
  level?: number;
}

export const signUpWithEmail = async (email: string, pass: string, name: string, role: UserRole) => {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password: pass,
  });

  if (authError) throw authError;

  if (authData.user) {
    const profile: UserProfile = {
      uid: authData.user.id,
      name,
      role,
      email,
      xp: 0,
      level: 1
    };

    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: profile.uid,
        name: profile.name,
        email: profile.email,
        role: profile.role,
        xp: profile.xp,
        level: profile.level
      });

    if (profileError) throw profileError;
    return profile;
  }
  throw new Error("Signup failed");
};

export const loginWithEmail = async (email: string, pass: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: pass,
  });

  if (error) throw error;
  if (data.user) {
    return await getUserProfile(data.user.id);
  }
  throw new Error("Login failed");
};

export const logout = () => supabase.auth.signOut();

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', uid)
    .maybeSingle();

  if (error) {
    console.error("Error fetching profile:", error);
    return null;
  }

  if (!data) return null;

  return {
    uid: data.id,
    name: data.name,
    role: data.role,
    email: data.email,
    xp: data.xp,
    level: data.level
  } as UserProfile;
};
