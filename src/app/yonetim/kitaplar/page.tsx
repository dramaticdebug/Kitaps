'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, X, Save, Image as ImageIcon, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KitapYonetimPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<any>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    coverImage: '',
    purchaseUrl: '',
    authorId: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [booksRes, authorsRes] = await Promise.all([
        fetch('/api/books'),
        fetch('/api/authors')
      ]);
      const booksData = await booksRes.json();
      const authorsData = await authorsRes.json();
      setBooks(booksData);
      setAuthors(authorsData);
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.authorId) {
      alert('Lütfen bir yazar seçin.');
      return;
    }
    try {
      const url = '/api/books';
      const method = editingBook ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingBook ? { ...formData, id: editingBook.id } : formData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setFormData({ title: '', description: '', coverImage: '', purchaseUrl: '', authorId: '' });
        fetchData();
      }
    } catch (error) {
      alert('İşlem başarısız oldu.');
    }
  };

  const deleteBook = async (id: string) => {
    if (!confirm('Bu kitabı silmek istediğinize emin misiniz?')) return;
    try {
      const response = await fetch(`/api/books?id=${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      alert('Silme işlemi başarısız oldu.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Kitap Yönetimi</h1>
          <p className="text-white/50">Tüm kitaplarını buradan yönetebilirsin.</p>
        </div>
        <button 
          onClick={() => {
            setEditingBook(null);
            setFormData({ title: '', description: '', coverImage: '', purchaseUrl: '', authorId: '' });
            setIsModalOpen(true);
          }}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-purple-600/20 active:scale-95"
        >
          <Plus size={20} /> Yeni Kitap
        </button>
      </div>

      {/* Books Table/Grid */}
      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="py-20 text-center text-white/20">Yükleniyor...</div>
        ) : books.length > 0 ? (
          books.map((book) => (
            <div key={book.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-6 group hover:bg-white/[0.08] transition-all">
              <div className="w-16 h-24 rounded-xl bg-white/10 overflow-hidden shrink-0 border border-white/10">
                {book.coverImage ? (
                  <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/20">
                    <ImageIcon size={24} />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-white truncate">{book.title}</h3>
                <p className="text-sm text-purple-400 font-semibold">{book.Author?.name || book.author?.name}</p>
                <p className="text-xs text-white/40 line-clamp-1 mt-1">{book.description}</p>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => {
                    setEditingBook(book);
                    setFormData({
                      title: book.title,
                      description: book.description,
                      coverImage: book.coverImage,
                      purchaseUrl: book.purchaseUrl || '',
                      authorId: book.authorId
                    });
                    setIsModalOpen(true);
                  }}
                  className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => deleteBook(book.id)}
                  className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center text-white/20">Kitap bulunamadı.</div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#150025] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-4">
                 <button onClick={() => setIsModalOpen(false)} className="text-white/40 hover:text-white transition-colors">
                   <X size={24} />
                 </button>
               </div>

               <h2 className="text-2xl font-bold text-white mb-8">
                 {editingBook ? 'Kitabı Düzenle' : 'Yeni Kitap Ekle'}
               </h2>

               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-semibold text-white/60">Kitap Adı</label>
                     <input 
                       required
                       type="text" 
                       value={formData.title}
                       onChange={(e) => setFormData({...formData, title: e.target.value})}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-semibold text-white/60">Yazar</label>
                     <div className="grid grid-cols-2 gap-3">
                       {[
                         { id: '9e4831d6-53fa-4d26-92de-d3928c7df399', name: 'Korkak Şair' },
                         { id: 'a0909f9b-a239-4a88-aa10-0d9ae2aca12f', name: 'Müzeyyen' }
                       ].map((author) => (
                         <button
                           key={author.id}
                           type="button"
                           onClick={() => setFormData({ ...formData, authorId: author.id })}
                           className={`px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 border flex items-center justify-center gap-2 ${
                             formData.authorId === author.id
                               ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-500/20'
                               : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
                           }`}
                         >
                           <User size={14} className={formData.authorId === author.id ? 'text-purple-400' : 'text-white/20'} />
                           {author.name}
                         </button>
                       ))}
                     </div>
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-white/60">Açıklama</label>
                   <textarea 
                     rows={3}
                     value={formData.description}
                     onChange={(e) => setFormData({...formData, description: e.target.value})}
                     className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                   />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-semibold text-white/60">Kapak Görseli URL</label>
                     <input 
                       type="text" 
                       value={formData.coverImage}
                       onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-semibold text-white/60">Satın Alma URL</label>
                     <input 
                       type="text" 
                       value={formData.purchaseUrl}
                       onChange={(e) => setFormData({...formData, purchaseUrl: e.target.value})}
                       className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                     />
                   </div>
                 </div>

                 <div className="pt-4">
                   <button 
                     type="submit"
                     className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-purple-100 transition-all active:scale-[0.98]"
                   >
                     <Save size={20} /> {editingBook ? 'Değişiklikleri Kaydet' : 'Kitabı Oluştur'}
                   </button>
                 </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
