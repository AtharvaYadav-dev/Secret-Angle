"use client";

import React from 'react';
import { Card } from './UIComponents';
import { MapPin, Info, Map as MapIcon } from 'lucide-react';

export const HungerMap = () => {
  const slums = [
    { name: "Dharavi", level: "Critical", count: 850 },
    { name: "Govandi", level: "High", count: 620 },
    { name: "Kurla", level: "Urgent", count: 440 },
  ];

  return (
    <Card className="p-0 overflow-hidden">
      <div className="bg-accent-trust p-4 text-white">
        <h3 className="text-lg font-bold">Mumbai Hunger Hotspots</h3>
        <p className="text-xs opacity-80 font-medium">Verified cluster locations for prioritized delivery</p>
      </div>
      
      <div className="relative h-64 bg-slate-100 p-4">
        {/* Map Visualization */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <MapIcon size={200} />
        </div>

        <div className="relative flex flex-col gap-3">
          {slums.map((slum, i) => (
            <div key={i} className="flex items-center justify-between bg-white/80 backdrop-blur-sm p-3 rounded-lg border border-gray-100 shadow-sm transition-all hover:translate-x-1">
              <div className="flex items-center gap-3">
                <MapPin className={slum.level === 'Critical' ? 'text-red-500' : slum.level === 'High' ? 'text-orange-500' : 'text-blue-500'} />
                <div>
                  <div className="font-bold text-sm text-gray-800">{slum.name} Cluster</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Verified Slum Area</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-[10px] font-black uppercase ${slum.level === 'Critical' ? 'text-red-600' : slum.level === 'High' ? 'text-orange-600' : 'text-blue-600'}`}>
                  {slum.level}
                </div>
                <div className="text-[10px] text-gray-500 font-bold">{slum.count}+ Meals Needed</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100 text-[10px] text-gray-400 font-medium italic">
        *Data aggregated from local NGO partners & volunteer reports.
      </div>
    </Card>
  );
};
