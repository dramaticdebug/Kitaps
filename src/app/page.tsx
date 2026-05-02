'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Feather } from 'lucide-react';
import Link from 'next/link';
import BookCard from '@/components/BookCard';
import GlassContainer from '@/components/GlassContainer';

// Placeholder books for display
const featuredBooks = [
  {
    title: 'Sessizliğin Dili',
    description: 'İçimizdeki fırtınaların sessiz tanığı olmak... Her satır bir nefes, her sayfa bir itiraf.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    authorName: 'Korkak Şair',
  },
  {
    title: 'Yıldızların Altında',
    description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi. Kaybolmuş anıların peşinde bir yolculuk.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    authorName: 'Müzeyyen',
  },
  {
    title: 'Gölgeler ve Işık',
    description: 'Karanlığın içinde parlamayı öğrenmek. Acının güzelliğe dönüştüğü an hakkında bir kitap.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    authorName: 'Korkak Şair',
  },
];

export default function HomePage() {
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
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200/70">Korkak Şair & Müzeyyen</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
          >
            <span className="purple-gradient-text">LAVİN</span>
          </motion.h1>

          {/* Poem */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-10"
          >
            <div className="glass rounded-2xl p-8 md:p-10 max-w-2xl mx-auto relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-700/15 rounded-full blur-3xl" />
              
              <Feather className="w-6 h-6 text-purple-400/60 mx-auto mb-4" />
              <div className="space-y-2 text-lg md:text-xl text-purple-100/80 italic font-light leading-relaxed relative z-10">
                <p>Güneşi andıran sessizlik</p>
                <p>Odamda bir ben bir sen&apos;sizlik</p>
                <p>Gözlerim kan çanağı tenimde tensizlik</p>
                <p>Uyumak istiyorum yanında uyut beni</p>
              </div>
              <div className="mt-6 text-sm text-purple-300/40 font-medium">— Korkak Şair</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/kitaplarim" className="btn-primary">
              <BookOpen className="w-4 h-4" />
              Kitapları Keşfet
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/iletisim" className="btn-secondary">
              Bize Ulaşın
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="section-title purple-gradient-text">Öne Çıkan Kitaplar</h2>
            <p className="section-subtitle mx-auto">
              Korkak Şair ve Müzeyyen&apos;in kaleminden çıkan en sevilen eserler
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBooks.map((book, i) => (
              <BookCard key={book.title} {...book} index={i} />
            ))}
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
    </div>
  );
}
