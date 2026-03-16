"use client";

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { getUserProfile, UserProfile } from '@/services/authService';
import { Sidebar } from '@/components/dashboards/Sidebar';
import { MaterialSymbol } from '@/components/MaterialSymbol';
import { PostSurplusForm } from '@/components/PostSurplusForm';
import { ImpactDashboard } from '@/components/ImpactDashboard';

export default function HotelDashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [donations, setDonations] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const profile = await getUserProfile(session.user.id);
        if (profile?.role !== 'donor') {
          router.push('/');
        } else {
          setUser(profile);
          // Subscribe to donations
          const { data: initialDonations } = await supabase
            .from('donations')
            .select('*')
            .eq('donor_id', session.user.id);
          
          setDonations(initialDonations || []);
          setLoading(false);

          const channel = supabase
            .channel('hotel_donations')
            .on(
              'postgres_changes',
              { event: '*', schema: 'public', table: 'donations', filter: `donor_id=eq.${session.user.id}` },
              (payload) => {
                // Update local state
                if (payload.eventType === 'INSERT') {
                  setDonations(prev => [payload.new, ...prev]);
                } else if (payload.eventType === 'UPDATE') {
                  setDonations(prev => prev.map(d => d.id === payload.new.id ? payload.new : d));
                } else if (payload.eventType === 'DELETE') {
                  setDonations(prev => prev.filter(d => d.id === payload.old.id));
                }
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
    <div className="min-h-screen bg-background-beige flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="ml-[280px] flex-1 p-12">
        <header className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-4xl font-black text-charcoal mb-2">Welcome Back, {user?.name}</h1>
                <p className="text-slate-400 font-bold">Your Surplus Management Hub</p>
            </div>
            <div className="flex gap-4">
                <div className="card !py-3 !px-6 flex items-center gap-3">
                   <MaterialSymbol name="location_on" size={20} className="text-primary" />
                   <span className="font-bold text-sm">Grand Plaza, Mumbai</span>
                </div>
                <div className="size-14 rounded-2xl bg-slate-200 overflow-hidden shadow-soft border-2 border-white">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} alt="avatar" />
                </div>
            </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <StatCard label="Active Donations" value={donations.filter(d => d.status === 'available').length.toString()} icon="restaurant" color="primary" />
                <StatCard label="Total Meals Saved" value="12,450" icon="volunteer_activism" color="accent-success" />
                <StatCard label="Active Angels" value="124" icon="group" color="accent-trust" />
            </div>

            <section>
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-black text-charcoal">Active Listings</h2>
                    <button onClick={() => setActiveTab('post')} className="text-primary font-bold flex items-center gap-2 hover:underline">
                        <MaterialSymbol name="add" size={20} />
                        Post New
                    </button>
                </div>
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {donations.filter(d => d.status !== 'delivered').map((donation) => (
                        <div key={donation.id} className="card flex justify-between items-center group hover:border-primary/20 transition-all">
                            <div className="flex items-center gap-6">
                                <div className="size-16 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    <MaterialSymbol name="fastfood" size={32} />
                                </div>
                                <div>
                                    <h3 className="font-black text-lg text-charcoal">{donation.foodName}</h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{donation.quantity} Meals • {donation.status}</p>
                                </div>
                            </div>
                            <MaterialSymbol name="chevron_right" size={24} className="text-slate-300 group-hover:text-primary transition-colors" />
                        </div>
                    ))}
                    {donations.filter(d => d.status !== 'delivered').length === 0 && (
                      <div className="col-span-full py-20 text-center opacity-30 italic font-bold">No active donations. Post one to get started!</div>
                    )}
                </div>
            </section>
          </div>
        )}

        {activeTab === 'post' && (
            <div className="max-w-[700px]">
                <h2 className="text-2xl font-black text-charcoal mb-8">Post Surplus Food</h2>
                <PostSurplusForm donorId={user?.uid || ''} />
            </div>
        )}

        {activeTab === 'impact' && (
            <div className="space-y-8">
                <ImpactDashboard />
            </div>
        )}
      </main>
    </div>
  );
}

const StatCard = ({ label, value, icon, color }: { label: string, value: string, icon: string, color: string }) => (
    <div className="card group hover:scale-[1.02] transition-all cursor-default overflow-hidden relative">
        <div className={`absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity`}>
            <MaterialSymbol name={icon} size={120} />
        </div>
        <div className={`size-14 rounded-2xl bg-${color}/10 text-${color} flex items-center justify-center mb-6`}>
            <MaterialSymbol name={icon} size={28} />
        </div>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-2">{label}</p>
        <p className="text-4xl font-black text-charcoal">{value}</p>
    </div>
);
