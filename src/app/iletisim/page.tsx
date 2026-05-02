'use client';

import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function IletisimPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Mail className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200/70">İletişim</span>
          </div>
          <h1 className="section-title purple-gradient-text">Bize Ulaşın</h1>
          <p className="section-subtitle mx-auto">Düşüncelerinizi, sorularınızı veya önerilerinizi paylaşın</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-purple-200/70 mb-2">Adınız</label>
              <input id="contact-name" type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Adınızı girin" />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-purple-200/70 mb-2">E-posta</label>
              <input id="contact-email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="E-posta adresinizi girin" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-purple-200/70 mb-2">Mesajınız</label>
              <textarea id="contact-message" required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="input-field resize-none" placeholder="Mesajınızı yazın..." />
            </div>
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center">
              {status === 'loading' ? 'Gönderiliyor...' : <><Send className="w-4 h-4" /> Mesaj Gönder</>}
            </button>

            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-400 text-sm mt-2">
                <CheckCircle className="w-4 h-4" /> Mesajınız başarıyla gönderildi!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                <AlertCircle className="w-4 h-4" /> Bir hata oluştu. Lütfen tekrar deneyin.
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
