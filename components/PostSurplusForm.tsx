"use client";

import React, { useState } from 'react';
import { postSurplus } from '@/services/foodService';
import { getCurrentLocation } from '@/services/locationService';
import { Card } from './UIComponents';

export const PostSurplusForm = ({ donorId }: { donorId: string }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: 10,
    prepTime: '',
    isVeg: true,
    storageTemp: '',
    expiryTime: 4,
    foodType: 'hot' as 'hot' | 'cold' | 'ambient',
    pickupAddress: ''
  });

  const validate = () => {
    const newErrors: string[] = [];
    if (formData.quantity < 10) newErrors.push("FSSAI Requirement: Minimum 10 meals required.");
    
    const temp = parseFloat(formData.storageTemp);
    if (!isNaN(temp)) {
      if (formData.foodType === 'hot' && temp < 63) {
        newErrors.push("Safety Alert: Hot food must be >63°C.");
      } else if (formData.foodType === 'cold' && temp > 7) {
        newErrors.push("Safety Alert: Cold food must be <7°C.");
      }
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const location = await getCurrentLocation();
      await postSurplus({
        donor_id: donorId,
        food_name: formData.foodName,
        quantity: formData.quantity,
        category: formData.foodType,
        is_veg: formData.isVeg,
        location,
        expiry_time: Number(formData.expiryTime),
        pickup_address: formData.pickupAddress
      });
      alert("Surplus posted successfully!");
      setFormData({
        foodName: '',
        quantity: 10,
        prepTime: '',
        isVeg: true,
        storageTemp: '',
        expiryTime: 4,
        foodType: 'hot',
        pickupAddress: ''
      });
      setErrors([]);
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card !p-8 border-primary/10 shadow-soft bg-white">
      {errors.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl mb-8 text-sm font-bold flex flex-col gap-1">
          {errors.map((err, i) => <div key={i}>{err}</div>)}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Food Item Name</label>
            <input 
              type="text" required placeholder="e.g. Mixed Vegetable Biryani"
              className="w-full h-14 bg-background-beige px-5 rounded-2xl border-none font-bold text-charcoal focus:ring-2 focus:ring-primary/20 outline-none placeholder:text-slate-300"
              value={formData.foodName}
              onChange={(e) => setFormData({...formData, foodName: e.target.value})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Meals</label>
              <input 
                type="number" required min="10"
                className="w-full h-14 bg-background-beige px-5 rounded-2xl border-none font-bold text-charcoal outline-none focus:ring-2 focus:ring-primary/20"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Storage Type</label>
              <select 
                className="w-full h-14 bg-background-beige px-5 rounded-2xl border-none font-bold text-charcoal outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                value={formData.foodType}
                onChange={(e) => setFormData({...formData, foodType: e.target.value as any})}
              >
                <option value="hot">🔥 Hot (&gt;63°C)</option>
                <option value="cold">❄️ Cold (&lt;7°C)</option>
                <option value="ambient">📦 Ambient</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Current Temp (°C)</label>
            <input 
              type="number" required placeholder="e.g. 70"
              className="w-full h-14 bg-background-beige px-5 rounded-2xl border-none font-bold text-charcoal outline-none focus:ring-2 focus:ring-primary/20"
              value={formData.storageTemp}
              onChange={(e) => setFormData({...formData, storageTemp: e.target.value})}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Shelf Life (Hrs)</label>
            <input 
              type="number" required min="1"
              className="w-full h-14 bg-background-beige px-5 rounded-2xl border-none font-bold text-charcoal outline-none focus:ring-2 focus:ring-primary/20"
              value={formData.expiryTime}
              onChange={(e) => setFormData({...formData, expiryTime: Number(e.target.value)})}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Dietary Category</label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              type="button"
              className={`h-14 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${formData.isVeg ? 'bg-primary/20 text-primary border-2 border-primary/20' : 'bg-background-beige text-slate-400 border-2 border-transparent'}`}
              onClick={() => setFormData({...formData, isVeg: true})}
            >
              <span className={`size-3 rounded-full ${formData.isVeg ? 'bg-primary' : 'bg-slate-300'}`} />
              Pure Veg
            </button>
            <button 
              type="button"
              className={`h-14 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${!formData.isVeg ? 'bg-red-50 text-red-600 border-2 border-red-100' : 'bg-background-beige text-slate-400 border-2 border-transparent'}`}
              onClick={() => setFormData({...formData, isVeg: false})}
            >
              <span className={`size-3 rounded-full ${!formData.isVeg ? 'bg-red-500' : 'bg-slate-300'}`} />
              Non-Veg
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Pickup Address / Wing</label>
          <div className="relative">
            <input 
              type="text" required placeholder="e.g. Loading Bay, Wing B"
              className="w-full h-14 bg-background-beige px-5 pl-12 rounded-2xl border-none font-bold text-charcoal outline-none focus:ring-2 focus:ring-primary/20"
              value={formData.pickupAddress}
              onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
            />
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">location_on</span>
          </div>
        </div>

        <div className="pt-4 border-t border-primary/5">
            <button type="submit" className="w-full btn-primary h-16 !rounded-[1.25rem] text-lg font-black" disabled={loading}>
            {loading ? 'Transmitting to Angels...' : 'Broadcast Surplus Now'}
            </button>
        </div>
        
        <p className="text-[10px] text-slate-400 text-center font-bold tracking-tight px-12 uppercase leading-normal">
          Authorized FSSAI Safe-Handling Verification Required. 
          Real-time location proximity filters are currently active.
        </p>
      </form>
    </div>
  );
};
