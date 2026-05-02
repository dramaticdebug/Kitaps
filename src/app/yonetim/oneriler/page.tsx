'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Star, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OnerilerYonetimPage() {
  const [recs, setRecs] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    coverImage: '',
    recommendedById: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [recsRes, authorsRes] = await Promise.all([
        fetch('/api/recommended'),
        fetch('/api/authors')
      ]);
      setRecs(await recsRes.json());
      setAuthors(await authorsRes.json());
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/recommended', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setFormData({ title: '', description: '', coverImage: '', recommendedById: '' });
        fetchData();
      }
    } catch (error) {
      alert('Hata oluştu.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Öneriler</h1>
          <p className="text-white/50">Yazarların önerdiği kitapları buradan yönetin.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-yellow-600/20 active:scale-95"
        >
          <Plus size={20} /> Yeni Öneri
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-white/20">Yükleniyor...</div>
        ) : recs.length > 0 ? (
          recs.map((rec, i) => (
            <motion.div 
              key={rec.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative group overflow-hidden"
            >
               <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="p-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/40 transition-all">
                   <Trash2 size={18} />
                 </button>
               </div>

               <div className="flex gap-4 mb-4">
                 <div className="w-16 h-24 rounded-xl bg-white/10 shrink-0 overflow-hidden border border-white/10">
                   {rec.coverImage && <img src={rec.coverImage} className="w-full h-full object-cover" />}
                 </div>
                 <div>
                   <h3 className="font-bold text-white leading-tight mb-1">{rec.title}</h3>
                   <div className="flex items-center gap-1 text-[10px] text-yellow-400 font-bold uppercase tracking-tighter">
                     <Star size={10} fill="currentColor" /> {rec.Author?.name} Önerisi
                   </div>
                 </div>
               </div>
               <p className="text-xs text-white/50 line-clamp-3">{rec.description}</p>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-white/20">Öneri bulunamadı.</div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-xl bg-[#1a0030] border border-white/10 rounded-3xl p-8 shadow-2xl">
               <h2 className="text-2xl font-bold text-white mb-6">Yeni Öneri Ekle</h2>
               <form onSubmit={handleSubmit} className="space-y-4">
                 <input 
                   placeholder="Kitap Adı"
                   required
                   value={formData.title}
                   onChange={e => setFormData({...formData, title: e.target.value})}
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500/50"
                 />
                 <select 
                   required
                   value={formData.recommendedById}
                   onChange={e => setFormData({...formData, recommendedById: e.target.value})}
                   className="w-full bg-[#1a0030] border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500/50"
                 >
                   <option value="">Öneren Yazar...</option>
                   {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                 </select>
                 <textarea 
                   placeholder="Neden öneriliyor?"
                   rows={3}
                   value={formData.description}
                   onChange={e => setFormData({...formData, description: e.target.value})}
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500/50"
                 />
                 <input 
                   placeholder="Kapak Görseli URL"
                   value={formData.coverImage}
                   onChange={e => setFormData({...formData, coverImage: e.target.value})}
                   className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500/50"
                 />
                 <button type="submit" className="w-full py-4 bg-yellow-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-yellow-500 transition-all">
                   <Save size={20} /> Öneriyi Kaydet
                 </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
