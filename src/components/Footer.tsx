import { BookOpen, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold purple-gradient-text">Korkak Şair & Müzeyyen</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-purple-200/40">
            <Link href="/kitaplarim" className="hover:text-purple-300 transition-colors">Kitaplarım</Link>
            <Link href="/kutuphanem" className="hover:text-purple-300 transition-colors">Kütüphanem</Link>
            <Link href="/oneriler" className="hover:text-purple-300 transition-colors">Öneriler</Link>
            <Link href="/iletisim" className="hover:text-purple-300 transition-colors">İletişim</Link>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1.5 text-sm text-purple-200/30">
            <span>Sevgiyle yapıldı</span>
            <Heart className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
          </div>
        </div>
      </div>
    </footer>
  );
}
