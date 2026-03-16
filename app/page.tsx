"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { getUserProfile, UserProfile } from '@/services/authService';
import { useRouter } from 'next/navigation';
import { 
  Hero, 
  StatsBar, 
  Workflow, 
  Testimonials, 
  CTABanner 
} from '@/components/LandingComponents';
import { MaterialSymbol } from '@/components/MaterialSymbol';
import { Auth } from '@/components/Auth';

export default function Home() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // 1. Check initial session
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        try {
          const profile = await getUserProfile(session.user.id);
          if (profile) {
            setUser(profile);
            if (profile.role === 'donor') router.push('/dashboard/hotel');
            if (profile.role === 'volunteer') router.push('/dashboard/volunteer');
          } else {
            console.warn("User authenticated but profile missing in database.");
            // Optionally: Sign out or show profile completion form
          }
        } catch (err) {
          console.error("Profile load error:", err);
        }
      }
      setLoading(false);
    };

    checkUser();

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const profile = await getUserProfile(session.user.id);
        if (profile) {
          setUser(profile);
          if (profile.role === 'donor') router.push('/dashboard/hotel');
          if (profile.role === 'volunteer') router.push('/dashboard/volunteer');
        } else {
          console.warn("No profile found for new session.");
        }
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background-beige">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="size-16 bg-primary rounded-2xl flex items-center justify-center text-white">
          <MaterialSymbol name="volunteer_activism" size={40} />
        </div>
        <div className="font-headings font-black text-2xl text-charcoal tracking-widest">SECRET ANGLE</div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-[100] border-b border-primary/5">
        <div className="max-w-[1240px] mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
               <MaterialSymbol name="volunteer_activism" size={24} />
            </div>
            <span className="font-headings font-black text-xl text-charcoal tracking-tight">SECRET ANGLE</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#how-it-works" className="font-bold text-slate-500 hover:text-primary transition-colors">How it Works</a>
            <a href="#testimonials" className="font-bold text-slate-500 hover:text-primary transition-colors">Success Stories</a>
            <button 
              onClick={() => setShowAuthModal(true)}
              className="px-8 py-3 bg-charcoal text-white rounded-xl font-bold hover:bg-primary transition-all shadow-lg active:scale-95"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        <Hero />
        <StatsBar />
        <Workflow />
        <Testimonials />
        <CTABanner />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-primary/5 py-12 px-6">
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-2 opacity-50">
             <MaterialSymbol name="volunteer_activism" size={24} className="text-charcoal" />
             <span className="font-headings font-black text-xl text-charcoal tracking-tight">SECRET ANGLE</span>
           </div>
           <p className="text-slate-400 font-bold text-sm">© 2026 Hunger Fighters India. FSSAI Licensed.</p>
           <div className="flex gap-6">
             <MaterialSymbol name="public" size={20} className="text-slate-300 hover:text-primary cursor-pointer" />
             <MaterialSymbol name="share" size={20} className="text-slate-300 hover:text-primary cursor-pointer" />
           </div>
        </div>
      </footer>

      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={() => setShowAuthModal(false)} />
          <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-2xl p-8 border border-primary/10">
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-6 right-6 text-slate-300 hover:text-charcoal transition-colors"
            >
              <MaterialSymbol name="close" size={24} />
            </button>
            <Auth onAuthSuccess={(profile) => {
              setUser(profile);
              setShowAuthModal(false);
            }} />
          </div>
        </div>
      )}
    </main>
  );
}
