'use client';

import React, { useState, useEffect } from 'react';
import { Mail, User, Calendar, Trash2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MesajYonetimPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await fetch('/api/messages');
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  }

  const deleteMessage = async (id: string) => {
    if (!confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
    alert('Silme işlemi için API rotası henüz eklenmedi.');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Mesajlar</h1>
        <p className="text-white/50">İletişim formundan gelen tüm talepler.</p>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-20 text-center text-white/20">Yükleniyor...</div>
        ) : messages.length > 0 ? (
          messages.map((msg, i) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                    <div className="flex items-center gap-1.5 text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">
                      <User size={14} /> {msg.name}
                    </div>
                    <div className="flex items-center gap-1.5 text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
                      <Mail size={14} /> {msg.email}
                    </div>
                    <div className="flex items-center gap-1.5 text-white/30 ml-auto">
                      <Calendar size={14} /> {new Date(msg.createdAt).toLocaleDateString('tr-TR')}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white">{msg.subject || 'Konu Belirtilmemiş'}</h3>
                    <p className="text-white/60 text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                   <button 
                    onClick={() => deleteMessage(msg.id)}
                    className="p-3 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                    title="Sil"
                   >
                     <Trash2 size={20} />
                   </button>
                   <a 
                    href={`mailto:${msg.email}`}
                    className="p-3 rounded-2xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    title="Yanıtla"
                   >
                     <ExternalLink size={20} />
                   </a>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center text-white/20">Henüz mesaj bulunmuyor.</div>
        )}
      </div>
    </div>
  );
}
