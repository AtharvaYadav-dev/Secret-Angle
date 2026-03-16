"use client";

import React from 'react';
import { Card } from './UIComponents';
import { Trophy, Building2 } from 'lucide-react';

export const Leaderboard = () => {
  const rescuers = [
    { name: "Rahul S.", points: 1250, rescues: 48, avatar: "RS", color: "bg-blue-500" },
    { name: "Anjali M.", points: 1100, rescues: 42, avatar: "AM", color: "bg-green-500" },
    { name: "Priya K.", points: 950, rescues: 35, avatar: "PK", color: "bg-orange-500" },
  ];

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Trophy size={20} className="text-yellow-500 shrink-0" /> Top Rescuers
        </h3>
        <span className="text-[10px] font-black text-primary bg-orange-50 px-2 py-1 rounded border border-orange-100 uppercase tracking-widest">THIS WEEK</span>
      </div>
      
      <div className="space-y-4">
        {rescuers.map((user, i) => (
          <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
            <div className="flex items-center gap-4">
              <div className="font-bold text-gray-300 w-4">#{i + 1}</div>
              <div className={`w-10 h-10 ${user.color} rounded-full flex items-center justify-center text-white font-black shadow-sm text-sm`}>
                {user.avatar}
              </div>
              <div>
                <div className="font-bold text-sm text-gray-800">{user.name}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{user.rescues} Safe Rescues</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-black text-accent-trust">{user.points}</div>
              <div className="text-[10px] text-gray-400 font-bold">POINTS</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export const ZeroWasteHotels = () => {
  const hotels = [
    { name: "Taj Lands End", saved: "4.2k kg", meals: 840 },
    { name: "The Leela", saved: "3.8k kg", meals: 760 },
  ];

  return (
    <Card className="mt-6 border-2 border-green-100 bg-green-50/20">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-green-700">
        <Building2 size={24} className="shrink-0" /> Zero-Waste Heroes
      </h3>
      <div className="space-y-3">
        {hotels.map((hotel, i) => (
          <div key={i} className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-green-50">
            <div>
              <div className="font-bold text-sm text-gray-800">{hotel.name}</div>
              <div className="text-[10px] text-green-600 font-black uppercase tracking-wider">{hotel.saved} Food Saved</div>
            </div>
            <div className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
              {hotel.meals} MEALS
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
