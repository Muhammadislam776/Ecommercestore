'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DashSidebar } from './dash-sidebar';

type DashMobileDrawerProps = {
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
};

export function DashMobileDrawer({ userName, userEmail, userImage }: DashMobileDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Trigger button */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card/80 text-foreground/60 backdrop-blur-sm transition-colors hover:bg-card hover:text-foreground lg:hidden"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {/* Overlay + Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 38 }}
              className="fixed inset-y-0 left-0 z-50 w-72 overflow-hidden border-r border-border/60 bg-background/95 shadow-2xl backdrop-blur-xl"
            >
              {/* Close button */}
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-foreground/40 transition-colors hover:bg-foreground/8 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <DashSidebar
                userName={userName}
                userEmail={userEmail}
                userImage={userImage}
                onNavigate={() => setOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
