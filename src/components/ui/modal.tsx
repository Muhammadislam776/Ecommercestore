'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const sizes = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl'
};

export function Modal({ isOpen, onClose, title, description, children, size = 'md' }: ModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/40 backdrop-blur-md"
          />

          {/* Modal dialogue frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className={`relative w-full ${sizes[size]} rounded-[2rem] border border-border/80 bg-card/90 p-6 sm:p-8 shadow-glow backdrop-blur-2xl overflow-y-auto max-h-[85vh] z-10 glass`}
          >
            {/* Header info */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border/40">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
                {description ? (
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                ) : null}
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                title="Close modal"
                className="text-muted-foreground hover:text-foreground transition-colors p-1.5 hover:bg-muted/10 rounded-xl"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Inner contents body */}
            <div className="pt-6">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
