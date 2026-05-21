'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  side?: 'left' | 'right';
};

export function Drawer({ isOpen, onClose, title, description, children, side = 'right' }: DrawerProps) {
  // Lock body scroll when drawer is open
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

  const slideX = side === 'right' ? '100%' : '-100%';

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex overflow-hidden">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/40 backdrop-blur-md"
          />

          {/* Drawer slide panel */}
          <motion.div
            initial={{ x: slideX }}
            animate={{ x: 0 }}
            exit={{ x: slideX }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`absolute top-0 bottom-0 ${side === 'right' ? 'right-0' : 'left-0'} w-full max-w-md border-l border-border/80 bg-card/90 p-6 sm:p-8 shadow-glow backdrop-blur-2xl overflow-y-auto z-10 glass flex flex-col`}
          >
            {/* Header info */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-border/40">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
                {description ? (
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                ) : null}
              </div>
              <button
                onClick={onClose}
                aria-label="Close drawer"
                title="Close drawer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1.5 hover:bg-muted/10 rounded-xl"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Inner contents body */}
            <div className="flex-1 py-6 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
