'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function GlassContainer({ children, className = '', delay = 0 }: GlassContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay }}
      viewport={{ once: true }}
      className={`glass rounded-2xl p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}
