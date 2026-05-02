'use client';

import { motion } from 'framer-motion';
import { Library, BookOpen } from 'lucide-react';
import BookCard from '@/components/BookCard';
import BookDetailModal from '@/components/BookDetailModal';
import { useEffect, useState } from 'react';

interface Book {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  Author?: { name: string };
  author?: { name: string };
}

const placeholderLibrary: Book[] = [
  {
    id: '1', title: 'Sessizliğin Dili',
    description: 'İçimizdeki fırtınaların sessiz tanığı olmak...',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    author: { name: 'Korkak Şair' },
  },
  {
    id: '2', title: 'Yıldızların Altında',
    description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    author: { name: 'Müzeyyen' },
  },
  {
    id: '3', title: 'Gölgeler ve Işık',
    description: 'Karanlığın içinde parlamayı öğrenmek.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    author: { name: 'Korkak Şair' },
  },
  {
    id: '4', title: 'Rüzgarın Şarkısı',
    description: 'Doğanın en güzel melodisini dinlemek.',
    coverImage: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
    author: { name: 'Müzeyyen' },
  },
];

export default function KutuphanemPage() {
  const [books, setBooks] = useState<Book[]>(placeholderLibrary);

  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/books')
      .then(res => res.json())
      .then(data => { if (data.length > 0) setBooks(data); })
      .catch(() => {});
  }, []);

  const handleBookClick = (book: any) => {
    setSelectedBook({
      ...book,
      authorName: getAuthorName(book)
    });
    setIsModalOpen(true);
  };

  const getAuthorName = (book: Book) => book.Author?.name || book.author?.name || '';

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Library className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200/70">Kütüphanem</span>
          </div>
          <h1 className="section-title purple-gradient-text">Kütüphane</h1>
          <p className="section-subtitle mx-auto">Tüm eserlerin toplandığı özel kütüphanemize hoş geldiniz</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
          className="glass rounded-2xl p-8 mb-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/15 rounded-full blur-3xl" />
          <Library className="w-10 h-10 text-purple-400/60 mx-auto mb-4" />
          <p className="text-purple-200/60 leading-relaxed max-w-2xl mx-auto relative z-10">
            Kütüphanemiz, Korkak Şair ve Müzeyyen&apos;in tüm eserlerini bir araya getirir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book, i) => (
            <BookCard 
              key={book.id} 
              title={book.title} 
              description={book.description} 
              coverImage={book.coverImage} 
              authorName={getAuthorName(book)} 
              onClick={() => handleBookClick(book)}
              index={i} 
            />
          ))}
        </div>
        {books.length === 0 && (
          <div className="text-center py-20 text-purple-200/40">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>Kütüphane henüz boş.</p>
          </div>
        )}
        <BookDetailModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          book={selectedBook} 
        />
      </div>
    </div>
  );
}
