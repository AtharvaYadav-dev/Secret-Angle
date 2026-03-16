"use client";

import React, { useState } from 'react';
import { signUpWithEmail, loginWithEmail, UserRole } from '@/services/authService';
import { Card, Logo } from './UIComponents';

export const Auth = ({ onAuthSuccess }: { onAuthSuccess: (user: any) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>('volunteer');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let user;
      if (isLogin) {
        user = await loginWithEmail(formData.email, formData.password);
      } else {
        user = await signUpWithEmail(formData.email, formData.password, formData.name, role);
      }
      onAuthSuccess(user);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="mb-8 flex flex-col items-center">
        <Logo size={64} />
        <h1 className="text-3xl font-bold mt-4 text-accent-trust text-center">Secret Angle</h1>
        <p className="text-gray-500 text-center mt-2">Connecting Surplus to Slums</p>
      </div>

      <Card className="w-full max-w-md">
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button 
            className={`flex-1 py-2 rounded-lg font-bold transition-all ${isLogin ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
            onClick={() => setIsLogin(true)}
          >Login</button>
          <button 
            className={`flex-1 py-2 rounded-lg font-bold transition-all ${!isLogin ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
            onClick={() => setIsLogin(false)}
          >Sign Up</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <input 
                type="text" required 
                className="w-full p-3 rounded-lg border border-gray-200 outline-none"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input 
              type="email" required 
              className="w-full p-3 rounded-lg border border-gray-200 outline-none"
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input 
              type="password" required 
              className="w-full p-3 rounded-lg border border-gray-200 outline-none"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold mb-2">My Role</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  className={`p-3 rounded-lg border-2 font-bold transition-all ${role === 'donor' ? 'border-primary bg-orange-50 text-primary' : 'border-gray-100 text-gray-400'}`}
                  onClick={() => setRole('donor')}
                >Donor (Hotel)</button>
                <button 
                  type="button"
                  className={`p-3 rounded-lg border-2 font-bold transition-all ${role === 'volunteer' ? 'border-primary bg-orange-50 text-primary' : 'border-gray-100 text-gray-400'}`}
                  onClick={() => setRole('volunteer')}
                >Claimant (Volunteer)</button>
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary mt-4" disabled={loading}>
            {loading ? 'Authenticating...' : (isLogin ? 'Login to Dashboard' : 'Create Account')}
          </button>
        </form>
      </Card>
    </div>
  );
};
