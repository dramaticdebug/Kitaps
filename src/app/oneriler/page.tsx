'use client';

import { motion } from 'framer-motion';
import { Star, BookOpen } from 'lucide-react';
import BookCard from '@/components/BookCard';
import BookDetailModal from '@/components/BookDetailModal';
import { useEffect, useState } from 'react';

interface RecBook {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  Author?: { name: string };
  recommendedBy?: { name: string };
}

const placeholderRecs: RecBook[] = [
  {
    id: '1', title: 'Suç ve Ceza',
    description: 'Fyodor Dostoyevski\'nin başyapıtı. İnsan ruhunun en karanlık köşelerini aydınlatan bir eser.',
    coverImage: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop',
    recommendedBy: { name: 'Korkak Şair' },
  },
  {
    id: '2', title: 'Küçük Prens',
    description: 'Antoine de Saint-Exupéry\'nin ölümsüz eseri. Büyüklerin dünyasına çocuk gözünden bakış.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop',
    recommendedBy: { name: 'Müzeyyen' },
  },
  {
    id: '3', title: 'Sefiller',
    description: 'Victor Hugo\'nun insanlık dramını anlatan muhteşem eseri.',
    coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop',
    recommendedBy: { name: 'Korkak Şair' },
  },
  {
    id: '4', title: 'Simyacı',
    description: 'Paulo Coelho\'nun kişisel efsaneni keşfetme yolculuğu.',
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop',
    recommendedBy: { name: 'Müzeyyen' },
  },
];

export default function OnerilerPage() {
  const [recs, setRecs] = useState<RecBook[]>(placeholderRecs);

  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/recommended')
      .then(res => res.json())
      .then(data => { if (data.length > 0) setRecs(data); })
      .catch(() => {});
  }, []);

  const handleBookClick = (book: any) => {
    setSelectedBook({
      ...book,
      authorName: `${getRecommenderName(book)} önerir`
    });
    setIsModalOpen(true);
  };

  const getRecommenderName = (rec: RecBook) => rec.Author?.name || rec.recommendedBy?.name || '';

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200/70">Öneriler</span>
          </div>
          <h1 className="section-title purple-gradient-text">Kitap Önerileri</h1>
          <p className="section-subtitle mx-auto">Korkak Şair ve Müzeyyen&apos;in okumanızı önerdiği kitaplar</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recs.map((rec, i) => (
            <BookCard 
              key={rec.id} 
              title={rec.title} 
              description={rec.description} 
              coverImage={rec.coverImage} 
              authorName={`${getRecommenderName(rec)} önerir`} 
              onClick={() => handleBookClick(rec)}
              index={i} 
            />
          ))}
        </div>
        {recs.length === 0 && (
          <div className="text-center py-20 text-purple-200/40">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>Henüz öneri eklenmemiş.</p>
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
