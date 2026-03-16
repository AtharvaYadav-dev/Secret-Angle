"use client";

import React from 'react';
import { Card } from './UIComponents';
import { ShieldCheck, Calendar, Package, Tag, QrCode } from 'lucide-react';

export const DigitalLabel = ({ post }: { post: any }) => {
  return (
    <Card className="border-2 border-dashed border-gray-200 bg-gray-50/50">
      <div className="flex justify-between items-center mb-6">
        <div className="bg-accent-trust text-white px-3 py-1 rounded text-[10px] font-black tracking-widest uppercase">
          FSSAI Traceable Label
        </div>
        <div className="text-[10px] font-bold text-gray-400">ID: {post.id?.slice(-8).toUpperCase()}</div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter flex items-center gap-1">
            <Package size={14} /> Item
          </span>
          <span className="text-sm font-black text-gray-800">{post.food_name}</span>
        </div>

        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter flex items-center gap-1">
            <Tag size={14} /> Category
          </span>
          <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${post.is_veg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {post.is_veg ? 'Veg' : 'Non-Veg'}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter flex items-center gap-1">
            <Calendar size={14} /> Use By
          </span>
          <span className="text-sm font-black text-primary">
            {new Date(new Date(post.posted_at || Date.now()).getTime() + (post.expiry_time || 4) * 3600000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm transition-transform active:scale-95 cursor-pointer">
        <div className="bg-gray-50 p-2 rounded-lg">
          <QrCode size={40} className="text-accent-trust" />
        </div>
        <div>
          <div className="text-sm font-black text-gray-800 uppercase tracking-tight leading-none mb-1">Scan for Handover</div>
          <p className="text-[10px] text-gray-400 font-bold leading-tight">Digital verification token for donor-volunteer exchange.</p>
        </div>
      </div>

      <p className="mt-4 text-[9px] text-center text-gray-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
        <ShieldCheck size={12} /> Certified Safe Logistical Handover
      </p>
    </Card>
  );
};
