'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Feather } from 'lucide-react';
import Link from 'next/link';
import BookCard from '@/components/BookCard';
import GlassContainer from '@/components/GlassContainer';
import BookDetailModal from '@/components/BookDetailModal';

// Featured books from database
export default function HomePage() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/books')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setBooks(data.slice(0, 3));
        }
      })
      .catch(err => console.error('Error fetching featured books:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleBookClick = (book: any) => {
    setSelectedBook({
      ...book,
      authorName: book.Author?.name || book.author?.name
    });
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            <span className="text-sm text-purple-200/70 font-medium tracking-wide">Korkak Şair & Müzeyyen</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold mb-8 leading-tight tracking-tighter"
          >
            <span className="purple-gradient-text drop-shadow-2xl">LAVİN</span>
          </motion.h1>

          {/* Poem */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12"
          >
            <div className="glass rounded-3xl p-10 md:p-14 max-w-2xl mx-auto relative overflow-hidden group">
              {/* Animated decorative backgrounds */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-colors duration-700" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-700/15 rounded-full blur-3xl group-hover:bg-purple-700/25 transition-colors duration-700" />
              
              <Feather className="w-8 h-8 text-purple-400/60 mx-auto mb-6" />
              <div className="space-y-4 text-xl md:text-2xl text-purple-100/90 italic font-light leading-relaxed relative z-10">
                <p className="hover:text-white transition-colors duration-300">Güneşi andıran sessizlik</p>
                <p className="hover:text-white transition-colors duration-300">Odamda bir ben bir sen&apos;sizlik</p>
                <p className="hover:text-white transition-colors duration-300">Gözlerim kan çanağı tenimde tensizlik</p>
                <p className="hover:text-white transition-colors duration-300">Uyumak istiyorum yanında uyut beni</p>
              </div>
              <div className="mt-8 flex items-center justify-center gap-2">
                <div className="h-[1px] w-8 bg-purple-500/30" />
                <span className="text-sm text-purple-300/50 font-semibold tracking-widest uppercase">Korkak Şair</span>
                <div className="h-[1px] w-8 bg-purple-500/30" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link href="/kitaplarim" className="btn-primary group">
              <BookOpen className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Kitapları Keşfet
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/iletisim" className="btn-secondary">
              Bize Ulaşın
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="px-6 py-24 relative overflow-hidden">
        {/* Section background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title purple-gradient-text text-4xl md:text-5xl">Öne Çıkan Kitaplar</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mx-auto mt-4 mb-6" />
            <p className="section-subtitle mx-auto text-lg text-purple-200/60 max-w-2xl">
              Korkak Şair ve Müzeyyen&apos;in ruhundan süzülen, okuyucuların kalbine dokunan en özel eserler.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              // Skeleton loaders
              [1, 2, 3].map((n) => (
                <div key={n} className="glass-card h-[450px] animate-pulse flex flex-col p-4">
                  <div className="w-full h-72 bg-purple-900/20 rounded-2xl mb-4" />
                  <div className="h-6 bg-purple-900/20 rounded w-3/4 mb-4" />
                  <div className="h-4 bg-purple-900/20 rounded w-full mb-2" />
                  <div className="h-4 bg-purple-900/20 rounded w-5/6" />
                </div>
              ))
            ) : books.length > 0 ? (
              books.map((book, i) => (
                <BookCard 
                  key={book.id} 
                  title={book.title}
                  description={book.description}
                  coverImage={book.coverImage}
                  authorName={book.Author?.name || book.author?.name} // Handle both casing
                  onClick={() => handleBookClick(book)}
                  index={i} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20 glass rounded-3xl">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-purple-400/40" />
                <p className="text-purple-200/40 text-lg italic">Henüz öne çıkan kitap bulunmuyor.</p>
              </div>
            )}
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <GlassContainer>
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6 purple-gradient-text">Hakkımızda</h2>
              <p className="text-purple-200/60 leading-relaxed text-lg max-w-2xl mx-auto">
                Korkak Şair ve Müzeyyen olarak, kelimelerin gücüne inanıyoruz.
                Her hikâye bir kapı, her şiir bir pencere. Sizleri edebiyatın
                büyülü dünyasına davet ediyoruz. Sayfalarımızda kaybolun,
                satırlarımızda kendinizi bulun.
              </p>
            </div>
          </GlassContainer>
        </div>
      </section>

      <BookDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        book={selectedBook} 
      />
    </div>
  );
}
