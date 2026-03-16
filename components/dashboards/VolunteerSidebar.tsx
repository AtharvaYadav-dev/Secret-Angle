"use client";

import React from 'react';
import { MaterialSymbol } from '../MaterialSymbol';
import { UserProfile } from '@/services/authService';
import { claimFood } from '@/services/foodService';

export const VolunteerSidebar = ({ missions, activeMissions, user }: { missions: any[], activeMissions: any[], user: UserProfile | null }) => {
  const currentXP = user?.xp || 0;
  const currentLevel = user?.level || 1;
  const progress = (currentXP % 500) / 500 * 100;

  const handleClaim = async (postId: string) => {
    if (!user) return;
    try {
      await claimFood(postId, user.uid);
      alert("Mission Claimed! Head to the pickup location.");
    } catch (err: any) {
      alert(err);
    }
  };

  return (
    <aside className="fixed right-0 top-0 bottom-0 w-[400px] bg-white/90 backdrop-blur-xl border-l border-primary/5 flex flex-col z-[50] shadow-2xl">
      {/* Active Missions Section */}
      {activeMissions.length > 0 && (
        <div className="p-8 pb-4 bg-primary/5 border-b border-primary/10">
            <h2 className="text-xl font-black text-charcoal flex items-center gap-3">
                My Active Tasks
                <span className="size-6 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-black">
                    {activeMissions.length}
                </span>
            </h2>
            <div className="mt-6 flex flex-col gap-4">
                {activeMissions.map((m, i) => (
                    <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-primary/20 flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-tighter">
                                {m.status === 'claimed' ? 'Ready for Pickup' : 'In Transit'}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400">#{m.id.slice(-4)}</span>
                        </div>
                        <h3 className="font-black text-charcoal">{m.food_name}</h3>
                        <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-500">{m.pickup_address}</span>
                            <button className="text-primary hover:underline">View OTP</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      <div className="p-8 pb-4">
        <h2 className="text-2xl font-black text-charcoal flex items-center gap-3">
          Available Near You
          <span className="text-xs bg-accent-success/10 text-accent-success px-3 py-1 rounded-full font-black">
            {missions.length} NEW
          </span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {missions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-30">
            <MaterialSymbol name="radar" size={64} className="mb-4" />
            <p className="font-bold">Scanning for surplus...</p>
          </div>
        ) : (
          missions.map((m, i) => (
            <div key={i} className="card group hover:border-primary/40 transition-all border-l-4 border-l-primary p-5 bg-white">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <h3 className="font-black text-lg text-charcoal">{m.food_name}</h3>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{m.pickup_address}</p>
                 </div>
                 <div className="size-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-sm">
                   {m.quantity}
                 </div>
               </div>
               
               <div className="flex items-center gap-4 mb-6 text-slate-500">
                 <div className="flex items-center gap-1 text-xs font-bold">
                   <MaterialSymbol name="schedule" size={16} />
                   <span>Prepared: {new Date(m.prepTime?.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                 </div>
                 <div className="flex items-center gap-1 text-xs font-bold text-accent-success">
                   <MaterialSymbol name="distance" size={16} />
                   <span>{m.distance || '0.4'} km</span>
                 </div>
               </div>

               <button 
                 onClick={() => handleClaim(m.id)}
                 className="w-full btn-primary !py-2.5 text-sm !rounded-xl group-hover:scale-[1.02] shadow-primary/20"
               >
                 Claim Mission
               </button>
            </div>
          ))
        )}
      </div>

      <div className="p-8 bg-charcoal text-white rounded-t-[2.5rem] mt-auto shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Your Rank</p>
          <p className="text-primary font-black text-xl">Level {currentLevel}</p>
        </div>
        <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden mb-4">
          <div className="h-full bg-primary rounded-full transition-all duration-1000 shadow-[0_0_10px_#FF8C00]" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between items-center">
            <div className="flex flex-col">
                <p className="text-lg font-black text-white leading-none">{currentXP}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Total XP</p>
            </div>
            <div className="flex flex-col items-end">
                <p className="text-lg font-black text-primary leading-none">{500 - (currentXP % 500)}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">XP to Next</p>
            </div>
        </div>
      </div>
    </aside>
  );
};
