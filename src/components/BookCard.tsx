'use client';

import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

interface BookCardProps {
  title: string;
  description: string;
  coverImage: string;
  authorName?: string;
  index?: number;
  onClick?: () => void;
}

export default function BookCard({ title, description, coverImage, authorName, index = 0, onClick }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onClick={onClick}
      className="glass-card overflow-hidden group cursor-pointer active:scale-[0.98] transition-transform"
    >
      {/* Cover Image */}
      <div className="relative h-72 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${coverImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0015] via-transparent to-transparent" />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-900/20 backdrop-blur-[2px]">
          <div className="p-3 rounded-full glass border-purple-500/30">
            <Eye className="w-6 h-6 text-white" />
          </div>
        </div>

        {authorName && (
          <div className="absolute top-3 right-3 glass px-3 py-1 rounded-full text-xs font-medium text-purple-200">
            {authorName}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-purple-200/50 line-clamp-3 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
