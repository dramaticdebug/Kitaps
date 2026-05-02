'use client';

import { motion } from 'framer-motion';
import { BookOpen, User } from 'lucide-react';
import BookCard from '@/components/BookCard';
import BookDetailModal from '@/components/BookDetailModal';
import { useState, useEffect } from 'react';

interface Book {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  Author?: { name: string };
  author?: { name: string };
}

// Fallback placeholder books
const placeholderBooks: Book[] = [
  {
    id: '1',
    title: 'Sessizliğin Dili',
    description: 'İçimizdeki fırtınaların sessiz tanığı olmak... Her satır bir nefes, her sayfa bir itiraf. Kalbin en derin köşelerinden yükselen bir çığlık.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    author: { name: 'Korkak Şair' },
  },
  {
    id: '2',
    title: 'Yıldızların Altında',
    description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi. Kaybolmuş anıların peşinde bir yolculuk. Gecenin karanlığında parıldayan umutlar.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    author: { name: 'Müzeyyen' },
  },
  {
    id: '3',
    title: 'Gölgeler ve Işık',
    description: 'Karanlığın içinde parlamayı öğrenmek. Acının güzelliğe dönüştüğü an hakkında bir kitap. Her gölge bir hikâye saklar.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    author: { name: 'Korkak Şair' },
  },
  {
    id: '4',
    title: 'Rüzgarın Şarkısı',
    description: 'Doğanın en güzel melodisini dinlemek. Yaprakların fısıltısında gizlenen sırlar. Rüzgarla birlikte özgürce uçan düşünceler.',
    coverImage: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
    author: { name: 'Müzeyyen' },
  },
  {
    id: '5',
    title: 'Kayıp Mektuplar',
    description: 'Hiç gönderilmemiş mektupların hikâyesi. Söylenmemiş sözlerin ağırlığını taşıyan sayfalar. Zamana karşı yazılmış aşk notları.',
    coverImage: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400&h=600&fit=crop',
    author: { name: 'Korkak Şair' },
  },
  {
    id: '6',
    title: 'Mor Akşamlar',
    description: 'Günbatımının en güzel rengi mor. Her akşam yeni bir başlangıç, her gece yeni bir son. Alacakaranlıkta yazılmış düşünceler.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop',
    author: { name: 'Müzeyyen' },
  },
];

export default function KitaplarimPage() {
  const [books, setBooks] = useState<Book[]>(placeholderBooks);
  const [filter, setFilter] = useState<string>('all');
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/books')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) setBooks(data);
      })
      .catch(() => {
        // Use placeholders on error
      });
  }, []);

  const handleBookClick = (book: any) => {
    setSelectedBook({
      ...book,
      authorName: getAuthorName(book)
    });
    setIsModalOpen(true);
  };

  const getAuthorName = (book: Book) => book.Author?.name || book.author?.name || '';

  const filtered = filter === 'all' ? books : books.filter(b => getAuthorName(b) === filter);

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200/70">Kitaplarım</span>
          </div>
          <h1 className="section-title purple-gradient-text">Tüm Kitaplar</h1>
          <p className="section-subtitle mx-auto">
            Korkak Şair ve Müzeyyen&apos;in kaleminden çıkan tüm eserler
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          {[
            { key: 'all', label: 'Tümü' },
            { key: 'Korkak Şair', label: 'Korkak Şair' },
            { key: 'Müzeyyen', label: 'Müzeyyen' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === tab.key
                  ? 'bg-gradient-to-r from-purple-600/50 to-purple-500/30 text-white border border-purple-500/40'
                  : 'glass text-purple-200/50 hover:text-white hover:bg-white/8'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((book, i) => (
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

        {filtered.length === 0 && (
          <div className="text-center py-20 text-purple-200/40">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>Henüz kitap eklenmemiş.</p>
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
