"use client";

import React, { useState, useEffect } from 'react';
import { Card } from './UIComponents';
import { Leaf, Utensils } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { MaterialSymbol } from './MaterialSymbol';

export const ImpactDashboard = () => {
  const [stats, setStats] = useState({ meals: 0, co2: 0 });
  const [feed, setFeed] = useState<any[]>([]);

  const fetchStats = async () => {
    try {
      const { data: impact } = await supabase.rpc('get_impact_stats');
      if (impact?.[0]) {
        setStats({
          meals: Number(impact[0].total_meals),
          co2: Number(impact[0].total_co2)
        });
      }

      const { data: latestFeed } = await supabase
        .from('donations')
        .select(`
          id,
          food_name,
          quantity,
          status,
          delivered_at
        `)
        .eq('status', 'delivered')
        .order('delivered_at', { ascending: false })
        .limit(5);
      
      setFeed(latestFeed || []);
    } catch (err) {
      console.error("Impact fetch error:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    
    const channel = supabase
      .channel('impact_updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, () => {
        fetchStats();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-orange-50 border-none p-6">
          <Utensils className="text-primary mb-4" size={32} />
          <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">Meals Rescued</div>
          <div className="text-3xl font-black text-charcoal">{stats.meals.toLocaleString()}</div>
        </Card>
        <Card className="bg-green-50 border-none p-6">
          <Leaf className="text-accent-success mb-4" size={32} />
          <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">CO2 Prevented</div>
          <div className="text-3xl font-black text-charcoal">{stats.co2.toFixed(1)} kg</div>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black text-charcoal flex items-center gap-2">
            <MaterialSymbol name="history" size={24} className="text-primary" />
            Live Rescue Feed
        </h3>
        <div className="space-y-3">
            {feed.map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-primary/5 flex justify-between items-center animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex items-center gap-4">
                        <div className="size-10 bg-accent-success/10 text-accent-success rounded-xl flex items-center justify-center">
                            <MaterialSymbol name="verified" size={20} />
                        </div>
                        <div>
                            <p className="font-black text-charcoal text-sm">{item.food_name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{item.quantity} Meals Saved</p>
                        </div>
                    </div>
                </div>
            ))}
            {feed.length === 0 && (
              <div className="py-20 text-center opacity-30 italic font-bold text-slate-400">
                  Waiting for more miracles...
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
