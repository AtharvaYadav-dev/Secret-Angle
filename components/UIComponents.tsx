"use client";

import React from 'react';
import { calculateDistance, Coordinates } from '@/services/locationService';
import { Heart } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Card = ({ children, className = '', style }: CardProps) => {
  return (
    <div 
      className={`bg-white rounded-[12px] shadow-sm p-4 border border-[#eee] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export const DistanceBadge = ({ userLoc, postLoc }: { userLoc: Coordinates | null, postLoc: Coordinates }) => {
  const distance = userLoc ? calculateDistance(userLoc, postLoc) : null;
  
  return (
    <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm font-bold border border-orange-100">
      {distance !== null ? `${distance.toFixed(1)} km away` : 'Calculating...'}
    </span>
  );
};

export const Logo = ({ size = 32 }: { size?: number }) => (
  <div 
    className="relative flex items-center justify-center" 
    style={{ width: size, height: size }}
  >
    <Heart 
      size={size} 
      className="absolute text-primary fill-primary"
    />
    <div 
      className="absolute font-headings font-bold text-white"
      style={{ 
        fontSize: size * 0.4, 
        marginTop: -size * 0.1
      }}
    >
      SA
    </div>
  </div>
);
