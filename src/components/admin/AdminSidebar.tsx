'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  BookOpen, 
  Star, 
  MessageSquare, 
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
  { id: 'dashboard', label: 'Panel', icon: LayoutDashboard, href: '/yonetim' },
  { id: 'books', label: 'Kitaplarım', icon: BookOpen, href: '/yonetim/kitaplar' },
  { id: 'recommendations', label: 'Öneriler', icon: Star, href: '/yonetim/oneriler' },
  { id: 'messages', label: 'Mesajlar', icon: MessageSquare, href: '/yonetim/mesajlar' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 z-50 flex flex-col border-r border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform duration-300">
            <span className="text-xl font-bold text-white">KS</span>
          </div>
          <div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Yönetim</h1>
            <p className="text-[10px] text-purple-400 uppercase tracking-widest font-semibold">Korkak Şair</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.id} href={item.href}>
              <div className={`
                relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive ? 'bg-purple-500/10 text-purple-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
              `}>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute left-0 w-1 h-6 bg-purple-500 rounded-r-full"
                  />
                )}
                <item.icon size={20} className={isActive ? 'text-purple-400' : 'group-hover:text-white transition-colors'} />
                <span className="font-medium text-sm">{item.label}</span>
                <ChevronRight size={14} className={`ml-auto opacity-0 group-hover:opacity-100 transition-all ${isActive ? 'translate-x-0 opacity-40' : '-translate-x-2'}`} />
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all duration-300 group">
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium text-sm">Çıkış Yap</span>
        </button>
      </div>
      
      {/* ⚠️ DEV MODE INDICATOR */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-20 left-4 right-4 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
          <p className="text-[10px] text-orange-400 text-center font-medium uppercase tracking-tight">
            ⚠️ Dev Mode: Auth Bypassed
          </p>
        </div>
      )}
    </aside>
  );
}
