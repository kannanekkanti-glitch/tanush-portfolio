import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg border border-[#B8A27C]/30 bg-[#151515] px-4 py-3 text-sm text-[#F5F3EF] shadow-2xl backdrop-blur-md"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B8A27C]/20 text-[#B8A27C]">
            <Check size={12} strokeWidth={3} />
          </div>
          <span className="font-mono text-xs text-[#F5F3EF]">{message}</span>
          <button
            onClick={onClose}
            className="ml-2 text-[#A3A3A3] transition-colors hover:text-[#F5F3EF]"
            aria-label="Close notification"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
