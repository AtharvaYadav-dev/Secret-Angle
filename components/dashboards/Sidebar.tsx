"use client";

import React from 'react';
import { MaterialSymbol } from '../MaterialSymbol';
import { logout } from '@/services/authService';

interface SidebarItemProps {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon, label, active, onClick }: SidebarItemProps) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
      active 
        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
        : 'text-slate-400 hover:bg-primary/5 hover:text-primary'
    }`}
  >
    <MaterialSymbol name={icon} size={24} />
    <span className="font-bold">{label}</span>
  </button>
);

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[280px] bg-white border-r border-primary/5 p-8 flex flex-col gap-12 z-[50]">
      <div className="flex items-center gap-3 px-2">
        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
          <MaterialSymbol name="volunteer_activism" size={24} />
        </div>
        <span className="font-headings font-black text-xl text-charcoal tracking-tight">SECRET ANGLE</span>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        <SidebarItem 
          icon="dashboard" 
          label="Overview" 
          active={activeTab === 'overview'} 
          onClick={() => setActiveTab('overview')} 
        />
        <SidebarItem 
          icon="add_circle" 
          label="New Donation" 
          active={activeTab === 'post'} 
          onClick={() => setActiveTab('post')} 
        />
        <SidebarItem 
          icon="history" 
          label="Past Deliveries" 
          active={activeTab === 'history'} 
          onClick={() => setActiveTab('history')} 
        />
        <SidebarItem 
          icon="analytics" 
          label="Impact Analytics" 
          active={activeTab === 'impact'} 
          onClick={() => setActiveTab('impact')} 
        />
      </nav>

      <div className="pt-8 border-t border-primary/5 flex flex-col gap-2">
        <SidebarItem 
          icon="settings" 
          label="Settings" 
          active={activeTab === 'settings'} 
          onClick={() => setActiveTab('settings')} 
        />
        <button 
          onClick={() => logout()}
          className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-50 transition-all font-bold"
        >
          <MaterialSymbol name="logout" size={24} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
