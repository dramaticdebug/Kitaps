'use client';

import React from 'react';
import { Bell, Search, User } from 'lucide-react';

interface AdminTopNavProps {
  user?: {
    username: string;
  };
}

export default function AdminTopNav({ user }: AdminTopNavProps) {
  return (
    <header className="h-20 border-b border-white/10 bg-black/20 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="relative w-96 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-purple-400 transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Ara..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 transition-all text-white placeholder:text-white/20"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-white/50 hover:text-white transition-colors group">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full border-2 border-black group-hover:scale-125 transition-transform" />
        </button>
        
        <div className="h-8 w-[1px] bg-white/10 mx-2" />

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-white">{user?.username || 'Admin'}</p>
            <p className="text-[10px] text-purple-400 font-bold uppercase tracking-tighter">Yönetici</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
            <User size={20} className="text-white/50" />
          </div>
        </div>
      </div>
    </header>
  );
}
