import React from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TooltipProps {
  children: ReactNode;
  content: string;
  show: boolean;
  delay?: number;
}

const Tooltip: React.FC<TooltipProps> = ({ children, content, show, delay = 0 }) => (
  <div className="relative inline-block">
    {children}
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.8 }}
          transition={{ delay }}
          className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap z-50 shadow-xl border border-white/10"
        >
          {content}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900/90"></div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Tooltip;