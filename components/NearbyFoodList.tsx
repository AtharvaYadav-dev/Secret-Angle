"use client";

import React, { useEffect, useState } from 'react';
import { FoodPost, subscribeToNearbyFood, claimFood } from '@/services/foodService';
import { getCurrentLocation, Coordinates } from '@/services/locationService';
import { Card, DistanceBadge } from './UIComponents';
import { MapPin, Clock, Info } from 'lucide-react';

const CountdownTimer = ({ expiryTime, claimedAt }: { expiryTime: number, claimedAt: any }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const start = new Date(claimedAt).getTime();
      const expiry = start + (expiryTime * 60 * 60 * 1000);
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft("EXPIRED");
        clearInterval(timer);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryTime, claimedAt]);

  return (
    <div style={{ 
      backgroundColor: timeLeft === "EXPIRED" ? "#FFEBEE" : "#FFF3E0", 
      color: timeLeft === "EXPIRED" ? "#B71C1C" : "#E65100",
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '0.85rem',
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    }}>
      <Clock size={14} />
      {timeLeft === "EXPIRED" ? "Safety Window Expired" : `Safety Window: ${timeLeft}`}
    </div>
  );
};

export const NearbyFoodList = ({ claimantId }: { claimantId: string }) => {
  const [posts, setPosts] = useState<FoodPost[]>([]);
  const [userLoc, setUserLoc] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const scan = async () => {
      try {
        const loc = await getCurrentLocation();
        setUserLoc(loc);
        
        const unsubscribe = subscribeToNearbyFood(loc.latitude, loc.longitude, (newPosts) => {
          setPosts(newPosts);
          setLoading(false);
        });

        return unsubscribe;
      } catch (err) {
        console.error("Scanning error:", err);
        setLoading(false);
      }
    };

    const cleanupPromise = scan();
    return () => {
      cleanupPromise.then(unsub => unsub?.());
    };
  }, []);

  const handleClaim = async (postId: string) => {
    try {
      await claimFood(postId, claimantId);
      alert("Food claimed successfully! Check your active tasks.");
    } catch (error: any) {
      alert(error.toString());
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-12 text-gray-500">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-4"></div>
      <p>Scanning hyperlocal surplus food...</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-bold text-gray-800">Available Rescues</h2>
        <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded uppercase tracking-wider">
          LIVE FEED
        </span>
      </div>

      {posts.length === 0 ? (
        <Card className="text-center py-12 flex flex-col items-center">
          <Info size={48} className="text-gray-300 mb-4" />
          <p className="text-gray-500 font-semibold">Zero surplus food in your 2km radius.</p>
          <p className="text-sm text-gray-400 mt-1">Check back soon for new hotel postings.</p>
        </Card>
      ) : (
        posts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-accent-trust">{post.food_name}</h3>
                <p className="text-gray-600 font-medium">
                  {post.quantity} Meals Available
                </p>
              </div>
              <DistanceBadge userLoc={userLoc} postLoc={post.location} />
            </div>

            <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500">
              <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-md">
                <Clock size={16} className="text-primary" />
                <span>Prep: {post.posted_at ? new Date(post.posted_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Recently'}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-md">
                <div className={`w-2.5 h-2.5 rounded-full ${post.is_veg ? 'bg-green-500' : 'bg-red-500'}`} />
                <span>{post.is_veg ? 'Veg' : 'Non-Veg'}</span>
              </div>
            </div>

            <button 
              className="btn-primary w-full" 
              onClick={() => handleClaim(post.id!)}
            >
              Rescue Now
            </button>
          </Card>
        ))
      )}
    </div>
  );
};
