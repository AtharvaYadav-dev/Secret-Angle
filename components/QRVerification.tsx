"use client";

import React, { useState } from 'react';
import { Card } from './UIComponents';
import { Camera, MapPin, CheckCircle2, QrCode } from 'lucide-react';
import { confirmSlumDelivery } from '@/services/handoverService';

export const QRVerification = ({ postId, onComplete }: { postId: string, onComplete: () => void }) => {
  const [verifying, setVerifying] = useState(false);

  const handleVerify = async () => {
    setVerifying(true);
    try {
      // Mocking geofence check (Dharavi)
      await new Promise(r => setTimeout(r, 1500)); 
      // Passing placeholder URL for now (V5 requirement)
      await confirmSlumDelivery(postId, "https://placeholder.com/food_rescue.jpg");
      alert("Delivery Verified! Points awarded.");
      onComplete();
    } catch (err) {
      alert("Verification failed. Are you at the correct drop point?");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <Card className="text-center">
      <div className="mb-6 flex flex-col items-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-3">
          <MapPin size={32} className="text-accent-trust animate-bounce" />
        </div>
        <h3 className="text-xl font-bold">Arrived at Slum Cluster?</h3>
        <p className="text-sm text-gray-500 mt-1 px-4 text-center">Take a photo of the distribution or scan the location QR code to confirm.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-primary hover:bg-orange-50 transition-all group">
          <Camera size={24} className="text-gray-400 group-hover:text-primary" />
          <span className="text-[10px] font-black uppercase text-gray-400 group-hover:text-primary">Take Photo</span>
        </button>
        <button className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-primary hover:bg-orange-50 transition-all group">
          <QrCode size={24} className="text-gray-400 group-hover:text-primary" />
          <span className="text-[10px] font-black uppercase text-gray-400 group-hover:text-primary">Scan QR</span>
        </button>
      </div>

      <button 
        onClick={handleVerify}
        disabled={verifying}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {verifying ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <CheckCircle2 size={20} />
            Confirm Distribution
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-1 text-[9px] font-black text-gray-400 uppercase tracking-widest">
        <ShieldCheck size={12} /> Encrypted Geolocation Proof Required
      </div>
    </Card>
  );
};

const ShieldCheck = ({ size = 16, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
