'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Library, Star, Mail, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Anasayfa', icon: Home },
  { href: '/kitaplarim', label: 'Kitaplarım', icon: BookOpen },
  { href: '/kutuphanem', label: 'Kütüphanem', icon: Library },
  { href: '/oneriler', label: 'Öneriler', icon: Star },
  { href: '/iletisim', label: 'İletişim', icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();

  // Don't show navbar on admin pages
  if (pathname.startsWith('/yonetim')) return null;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-4">
        <div className="glass-strong rounded-2xl px-6 py-3 max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-shadow">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold purple-gradient-text hidden sm:block">
                Korkak Şair
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-purple-200/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 bg-gradient-to-r from-purple-600/40 to-purple-500/20 rounded-xl border border-purple-500/30"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10 hidden md:block">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Admin Link */}
            <Link
              href="/yonetim"
              className="p-2 rounded-xl text-purple-300/40 hover:text-purple-300 hover:bg-white/5 transition-all duration-300"
              title="Yönetim Paneli"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
