'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Star, MessageSquare, Users, TrendingUp, ArrowUpRight, Plus } from 'lucide-react';
import Link from 'next/link';

interface AdminDashboardProps {
  user: any;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const [stats, setStats] = useState([
    { label: 'Toplam Kitap', value: '...', icon: Book, color: 'bg-blue-500', trend: 'Yükleniyor' },
    { label: 'Önerilenler', value: '...', icon: Star, color: 'bg-yellow-500', trend: 'Yükleniyor' },
    { label: 'Mesajlar', value: '...', icon: MessageSquare, color: 'bg-purple-500', trend: 'Yükleniyor' },
    { label: 'Ziyaretçi', value: '1,240', icon: Users, color: 'bg-green-500', trend: '+18%' },
  ]);

  const [recentBooks, setRecentBooks] = useState<any[]>([]);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [booksRes, recsRes, msgRes] = await Promise.all([
          fetch('/api/books'),
          fetch('/api/recommended'),
          fetch('/api/messages')
        ]);

        const books = await booksRes.json();
        const recs = await recsRes.json();
        const messages = await msgRes.json();

        setRecentBooks(books.slice(0, 3));
        setRecentMessages(messages.slice(0, 2));

        setStats([
          { label: 'Toplam Kitap', value: books.length.toString(), icon: Book, color: 'bg-blue-500', trend: 'Aktif' },
          { label: 'Önerilenler', value: recs.length.toString(), icon: Star, color: 'bg-yellow-500', trend: 'Aktif' },
          { label: 'Mesajlar', value: messages.length.toString(), icon: MessageSquare, color: 'bg-purple-500', trend: 'Yeni' },
          { label: 'Ziyaretçi', value: '1,240', icon: Users, color: 'bg-green-500', trend: '+18%' },
        ]);
      } catch (error) {
        console.error('Dashboard Fetch Error:', error);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white">Hoş Geldin, {user.username} 👋</h1>
        <p className="text-white/50">İşte platformundaki son durum ve istatistikler.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl group hover:border-purple-500/50 transition-all duration-500 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.color} opacity-10 blur-3xl rounded-full -mr-12 -mt-12 group-hover:opacity-20 transition-opacity`} />
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.color}/20 text-white`}>
                <stat.icon size={24} className={stat.color.replace('bg-', 'text-')} />
              </div>
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest bg-white/5 px-2 py-1 rounded-lg">Canlı</span>
            </div>
            
            <div className="space-y-1">
              <p className="text-white/40 text-sm font-medium">{stat.label}</p>
              <div className="flex items-end gap-3">
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                <span className="text-[10px] text-green-400 font-bold mb-1 flex items-center">
                  <TrendingUp size={10} className="mr-1" /> {stat.trend}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">Son Kitaplar</h2>
            <Link href="/yonetim/kitaplar" className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1 font-semibold">
              Tümünü Gör <ArrowUpRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentBooks.length > 0 ? (
              recentBooks.map((book, i) => (
                <div key={book.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-transparent hover:border-white/10 hover:bg-white/[0.07] transition-all group">
                  <div className="w-12 h-16 rounded-lg bg-white/10 overflow-hidden relative">
                    {book.coverImage ? (
                      <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 animate-pulse" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">{book.title}</h4>
                    <p className="text-xs text-white/40">{book.Author?.name || 'Yazar Belirtilmemiş'}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase">Yayında</span>
                </div>
              ))
            ) : (
              <p className="text-white/20 text-center py-8">Henüz kitap bulunmuyor.</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Link href="/yonetim/kitaplar">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/20 backdrop-blur-xl relative overflow-hidden group mb-6">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <h3 className="text-lg font-bold text-white mb-2">Hızlı Eylem</h3>
              <p className="text-white/60 text-sm mb-6">Yeni bir kitap ekleyerek kütüphaneni genişletmeye ne dersin?</p>
              <div className="w-full py-4 rounded-2xl bg-white text-black font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-white/10">
                <Plus size={18} /> Yeni Kitap Ekle
              </div>
            </div>
          </Link>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
             <div className="flex items-center justify-between mb-6">
               <h3 className="text-lg font-bold text-white">Son Mesajlar</h3>
               <Link href="/yonetim/mesajlar" className="text-[10px] text-purple-400 font-bold uppercase tracking-widest hover:text-white transition-colors">Tümü</Link>
             </div>
             <div className="space-y-4">
               {recentMessages.length > 0 ? (
                 recentMessages.map((msg, i) => (
                   <div key={msg.id} className="flex gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-300 shrink-0">
                       {msg.name[0]}
                     </div>
                     <div className="flex flex-col gap-1 min-w-0">
                       <p className="text-xs font-bold text-white truncate">{msg.name}</p>
                       <p className="text-[10px] text-white/40 line-clamp-1 italic">{msg.message}</p>
                     </div>
                   </div>
                 ))
               ) : (
                 <p className="text-white/20 text-[10px] text-center">Mesaj bulunmuyor.</p>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
