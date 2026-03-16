"use client";

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { getUserProfile, UserProfile } from '@/services/authService';
import { VolunteerSidebar } from '@/components/dashboards/VolunteerSidebar';
import { HungerMap } from '@/components/HungerMap';
import { MaterialSymbol } from '@/components/MaterialSymbol';
import { requestNotificationPermission } from '@/services/notificationService';

export default function VolunteerDashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState<any[]>([]);
  const [myMissions, setMyMissions] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const profile = await getUserProfile(session.user.id);
        if (profile?.role !== 'volunteer') {
          router.push('/');
        } else {
          setUser(profile);
          requestNotificationPermission();
          
          // Subscribe to available and MY missions
          const { data: initialAvailable } = await supabase
            .from('donations')
            .select('*')
            .eq('status', 'available');
          setDonations(initialAvailable || []);

          const { data: initialMy } = await supabase
            .from('donations')
            .select('*')
            .eq('claimant_id', session.user.id)
            .in('status', ['claimed', 'in_transit']);
          setMyMissions(initialMy || []);
          setLoading(false);

          const channel = supabase
            .channel('volunteer_feed')
            .on(
              'postgres_changes',
              { event: '*', schema: 'public', table: 'donations' },
              (payload) => {
                // Refresh both for simplicity on any donation change
                // In production, you'd filter more granularly
                supabase.from('donations').select('*').eq('status', 'available')
                  .then(({ data }) => setDonations(data || []));
                
                supabase.from('donations').select('*').eq('claimant_id', session.user.id).in('status', ['claimed', 'in_transit'])
                  .then(({ data }) => setMyMissions(data || []));
              }
            )
            .subscribe();

          return () => {
             supabase.removeChannel(channel);
          };
        }
      } else {
        router.push('/');
      }
    };
    checkUser();
  }, [router]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background-beige">
       <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background-beige overflow-hidden">
      {/* Floating Top Nav */}
      <nav className="fixed top-8 left-8 z-[100] flex items-center gap-6">
         <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-[2rem] shadow-2xl border border-primary/5 flex items-center gap-4">
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
               <MaterialSymbol name="volunteer_activism" size={24} />
            </div>
            <span className="font-headings font-black text-xl text-charcoal tracking-tight">SECRET ANGLE</span>
         </div>
         
         <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-[2rem] shadow-2xl border border-primary/5 flex items-center gap-3">
            <MaterialSymbol name="person" size={20} className="text-slate-400" />
            <span className="font-bold text-sm text-charcoal">{user?.name} <span className="text-primary italic ml-2">Lvl 12</span></span>
         </div>
      </nav>

      {/* Main Map Area */}
      <main className="fixed inset-0 pt-0">
         <HungerMap />
      </main>

      {/* Sidebar Mission Control */}
      {/* Sidebar Mission Control */}
      <VolunteerSidebar missions={donations} activeMissions={myMissions} user={user} />

      {/* Bottom Tool Bar */}
      <div className="fixed bottom-8 left-8 z-[100] flex gap-4">
         <ActionButton icon="my_location" label="Re-center" />
         <ActionButton icon="filter_list" label="Filters" />
         <ActionButton icon="chat" label="Support" badge="2" />
      </div>
    </div>
  );
}

const ActionButton = ({ icon, label, badge }: { icon: string, label: string, badge?: string }) => (
    <button className="bg-charcoal text-white h-14 px-6 rounded-2xl flex items-center gap-3 shadow-2xl hover:bg-primary transition-all relative group">
        <MaterialSymbol name={icon} size={22} />
        <span className="font-bold text-sm hidden group-hover:block transition-all">{label}</span>
        {badge && (
            <span className="absolute -top-2 -right-2 bg-primary text-charcoal size-5 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-charcoal">
                {badge}
            </span>
        )}
    </button>
);
