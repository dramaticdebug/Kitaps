'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Book, ShoppingCart, User, Calendar } from 'lucide-react';

interface BookDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: {
    title: string;
    description: string;
    coverImage: string;
    authorName?: string;
    purchaseUrl?: string;
    createdAt?: string;
  } | null;
}

export default function BookDetailModal({ isOpen, onClose, book }: BookDetailModalProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && book && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0a0015]/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-gradient-to-br from-[#1a0030] to-[#0a0015] border border-purple-500/20 rounded-[2.5rem] shadow-2xl shadow-purple-500/10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 rounded-full glass hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto md:overflow-hidden">
              {/* Image Side */}
              <div className="w-full md:w-[40%] h-[400px] md:h-auto relative">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0030] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#1a0030]" />
              </div>

              {/* Text Side */}
              <div className="w-full md:w-[60%] p-8 md:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  {/* Author Tag */}
                  {book.authorName && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full"
                    >
                      <User className="w-4 h-4 text-purple-400" />
                      <span className="text-sm font-medium text-purple-200">{book.authorName}</span>
                    </motion.div>
                  )}

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-5xl font-bold text-white leading-tight"
                  >
                    {book.title}
                  </motion.h2>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-4 text-sm text-purple-300/60"
                  >
                    <div className="flex items-center gap-1.5">
                      <Book className="w-4 h-4" />
                      <span>E-Kitap & Basılı</span>
                    </div>
                    {book.createdAt && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(book.createdAt).toLocaleDateString('tr-TR')}</span>
                      </div>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-semibold text-purple-200/80">Kitap Hakkında</h3>
                    <p className="text-purple-100/60 leading-relaxed text-lg italic font-light">
                      &quot;{book.description}&quot;
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pt-6"
                  >
                    <a
                      href={book.purchaseUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-purple-100 transition-all active:scale-95 group"
                    >
                      <ShoppingCart className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Satın Al / İncele
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
