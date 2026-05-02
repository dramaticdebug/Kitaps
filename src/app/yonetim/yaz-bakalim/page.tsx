'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import GlassContainer from '@/components/GlassContainer';
import { Plus, PenTool, Calendar, User, ChevronRight, Trash2, Loader2 } from 'lucide-react';

interface Draft {
  id: string;
  title: string;
  content: string;
  author_name: string;
  last_edited: string;
  image_url?: string;
}

export default function YazBakalimPage() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchDrafts();
  }, []);

  const fetchDrafts = async () => {
    try {
      const res = await fetch('/api/drafts');
      if (res.ok) {
        const data = await res.json();
        setDrafts(data);
      }
    } catch (error) {
      console.error('Failed to fetch drafts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickWrite = async () => {
    try {
      const res = await fetch('/api/drafts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'İsimsiz Taslak' }),
      });
      if (res.ok) {
        const data = await res.json();
        router.push(`/yonetim/yaz-bakalim/${data.id}`);
      }
    } catch (error) {
      console.error('Failed to quick write:', error);
    }
  };

  const handleCreateDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const res = await fetch('/api/drafts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      });
      if (res.ok) {
        setNewTitle('');
        setIsCreating(false);
        fetchDrafts();
      }
    } catch (error) {
      console.error('Failed to create draft:', error);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (!confirm('Bu taslağı silmek istediğine emin misin?')) return;

    try {
      const res = await fetch(`/api/drafts/${id}`, { method: 'DELETE' });
      if (res.ok) fetchDrafts();
    } catch (error) {
      console.error('Failed to delete draft:', error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Yaz Bakalım
          </h1>
          <p className="text-purple-400/60 mt-1">İlhamını kelimelere dökme vakti...</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleQuickWrite}
            disabled={loading}
            className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl border border-white/10 flex items-center gap-2 transition-all active:scale-95"
          >
            <PenTool size={20} className="text-purple-400" />
            <span>Hemen Yazmaya Başla</span>
          </button>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-purple-500/20 active:scale-95"
          >
            <Plus size={20} />
            <span>Yeni Kitap Oluştur</span>
          </button>
        </div>
      </div>

      {isCreating && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassContainer className="!p-6 border border-purple-500/30">
            <form onSubmit={handleCreateDraft} className="flex gap-4">
              <input
                type="text"
                autoFocus
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Kitap başlığı..."
                className="flex-1 bg-purple-950/40 border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
              <button
                type="submit"
                className="bg-white text-purple-900 px-6 py-3 rounded-xl font-bold hover:bg-purple-100 transition-colors"
              >
                Oluştur
              </button>
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="text-purple-300 hover:text-white px-4"
              >
                Vazgeç
              </button>
            </form>
          </GlassContainer>
        </motion.div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
        </div>
      ) : drafts.length === 0 ? (
        <div className="text-center py-20 bg-purple-950/10 rounded-3xl border border-dashed border-purple-500/20">
          <PenTool className="w-12 h-12 text-purple-500/30 mx-auto mb-4" />
          <p className="text-purple-300/40">Henüz bir taslak yok. İlkini oluşturmaya ne dersin?</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drafts.map((draft, index) => (
            <motion.div
              key={draft.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/yonetim/yaz-bakalim/${draft.id}`}>
                <GlassContainer className="group hover:border-purple-500/50 transition-all h-full flex flex-col relative overflow-hidden">
                  {draft.image_url && (
                    <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0015] via-[#0a0015]/80 to-transparent z-10" />
                      <img src={draft.image_url} alt="" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                    </div>
                  )}
                  
                  <div className="relative z-10 flex justify-between items-start mb-4">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                      <PenTool size={20} />
                    </div>
                    <button
                      onClick={(e) => handleDelete(e, draft.id)}
                      className="p-2 rounded-lg text-purple-500/30 hover:text-red-400 hover:bg-red-400/10 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <h3 className="relative z-10 text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                    {draft.title}
                  </h3>
                  <div className="relative z-10 mt-auto pt-4 flex items-center justify-between text-sm text-purple-300/40">
                    <div className="flex items-center gap-2">
                      <User size={14} />
                      <span>{draft.author_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{new Date(draft.last_edited).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                  <div className="relative z-10 mt-4 flex items-center gap-2 text-purple-400 font-medium text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                    <span>Yazmaya Devam Et</span>
                    <ChevronRight size={16} />
                  </div>
                </GlassContainer>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
