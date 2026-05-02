'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Save, 
  Trash2, 
  Loader2, 
  Maximize2, 
  Minimize2,
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  AlertCircle
} from 'lucide-react';
import GlassContainer from '@/components/GlassContainer';
import { supabase } from '@/lib/supabase';

interface Draft {
  id: string;
  title: string;
  content: string;
  author_name: string;
  image_url?: string;
}

export default function EditorPage({ params }: { params: { id: string } }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isZenMode, setIsZenMode] = useState(false);
  
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchDraft();
  }, [params.id]);

  const fetchDraft = async () => {
    try {
      const res = await fetch(`/api/drafts/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setDraft(data);
        setContent(data.content || '');
        setTitle(data.title);
        setImageUrl(data.image_url || '');
      } else {
        router.push('/yonetim/yaz-bakalim');
      }
    } catch (error) {
      console.error('Failed to fetch draft:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (customImageUrl?: string) => {
    setSaving(true);
    setSaveStatus('idle');
    try {
      const res = await fetch(`/api/drafts/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, title, image_url: customImageUrl ?? imageUrl }),
      });
      if (res.ok) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `${params.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('covers')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('covers')
        .getPublicUrl(filePath);

      setImageUrl(publicUrl);
      await handleSave(publicUrl);
      setShowImageInput(false);
    } catch (error: any) {
      console.error('Image upload failed:', error);
      alert('Görsel yüklenirken bir hata oluştu: ' + error.message);
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className={`transition-all duration-500 min-h-screen relative ${isZenMode ? 'fixed inset-0 z-[100] bg-[#0a0015] p-12 overflow-y-auto' : 'space-y-6'}`}>
      {/* Background Image (blurred) */}
      {imageUrl && (
        <div className="absolute inset-0 z-0 overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img src={imageUrl} alt="Cover" className="w-full h-full object-cover blur-3xl scale-110" />
        </div>
      )}

      {/* Top Bar */}
      <div className="relative z-50 flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          {!isZenMode && (
            <button
              onClick={() => router.push('/yonetim/yaz-bakalim')}
              className="p-2 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <div className="flex flex-col">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-transparent text-2xl font-bold text-white focus:outline-none border-b border-transparent focus:border-purple-500/30 transition-all px-1 placeholder:text-purple-300/30"
              placeholder="İsimsiz Taslak..."
            />
            <p className="text-purple-400/40 text-sm mt-1 px-1">Yazar: {draft?.author_name}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowImageInput(!showImageInput)}
              className={`p-3 rounded-xl transition-all ${imageUrl ? 'bg-purple-500/20 text-purple-300' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}`}
              title="Kapak Görseli Ekle"
            >
              <ImageIcon size={20} />
            </button>
            
            <AnimatePresence>
              {showImageInput && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 w-80 p-5 rounded-2xl bg-[#120524] border border-purple-500/20 shadow-2xl z-50"
                >
                  <label className="block text-xs font-bold text-purple-400 uppercase tracking-wider mb-3">Kapak Görseli</label>
                  
                  <div className="mb-4">
                    <input 
                      type="file" 
                      id="cover-upload"
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                    />
                    <label 
                      htmlFor="cover-upload"
                      className={`w-full flex items-center justify-center gap-2 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-purple-300 px-4 py-3 rounded-xl transition-all cursor-pointer ${uploadingImage ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      {uploadingImage ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                      <span className="font-medium text-sm">{uploadingImage ? 'Yükleniyor...' : 'Cihazdan Seç'}</span>
                    </label>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px bg-white/10 flex-1" />
                    <span className="text-white/20 text-xs font-bold uppercase">veya URL kullan</span>
                    <div className="h-px bg-white/10 flex-1" />
                  </div>

                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                  />
                  {imageUrl && (
                    <div className="mt-3 rounded-lg overflow-hidden border border-white/10 h-32 relative group">
                      <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                      <button 
                        onClick={() => { setImageUrl(''); handleSave(''); }}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-red-400"
                      >
                        Görseli Kaldır
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setIsZenMode(!isZenMode)}
            className="p-3 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all"
            title={isZenMode ? 'Normal Mod' : 'Zen Modu (Tam Ekran)'}
          >
            {isZenMode ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </button>
          
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-purple-500/20"
          >
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            <span>Kaydet</span>
          </button>

          <AnimatePresence>
            {saveStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 text-green-400 font-medium bg-green-400/10 px-4 py-2 rounded-lg"
              >
                <CheckCircle2 size={16} />
                <span>Kaydedildi</span>
              </motion.div>
            )}
            {saveStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 text-red-400 font-medium bg-red-400/10 px-4 py-2 rounded-lg"
              >
                <AlertCircle size={16} />
                <span>Hata Oluştu</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Editor Area */}
      <div className={`relative z-10 max-w-4xl mx-auto w-full transition-all duration-700 ${isZenMode ? 'mt-12' : ''}`}>
        <div className="relative">
          {/* Decorative left line */}
          <div className="absolute left-[-2rem] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
          
          <textarea
            ref={textareaRef}
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-transparent text-purple-100 text-lg leading-relaxed placeholder:text-purple-300/10 focus:outline-none resize-none min-h-[500px]"
            placeholder="İçinden geçenleri buraya dök şair..."
          />
        </div>
      </div>

      {/* Zen Mode Close (Corner) */}
      {isZenMode && (
        <div className="fixed bottom-8 right-8">
           <p className="text-purple-300/20 text-xs uppercase tracking-widest font-bold mb-4">Zen Yazım Modu Aktif</p>
        </div>
      )}
    </div>
  );
}
