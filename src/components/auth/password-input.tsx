'use client';

import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

type PasswordInputProps = {
  id?: string;
  name?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  value?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, error, ...props }, ref) => {
    const [show, setShow] = useState(false);

    return (
      <div className="relative">
        {/* Lock icon */}
        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />

        <input
          ref={ref}
          type={show ? 'text' : 'password'}
          className={cn(
            'glass-input h-12 w-full rounded-xl pl-11 pr-12 text-sm text-white placeholder:text-white/30',
            'focus:outline-none',
            error && 'border-rose-500/60 focus:border-rose-500/60 focus:shadow-none',
            className
          )}
          {...props}
        />

        {/* Toggle button */}
        <button
          type="button"
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-white/30 transition-colors hover:text-white/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-violet-500"
        >
          <AnimatePresence mode="wait" initial={false}>
            {show ? (
              <motion.span
                key="eye-off"
                initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 15 }}
                transition={{ duration: 0.15 }}
              >
                <EyeOff className="h-4 w-4" />
              </motion.span>
            ) : (
              <motion.span
                key="eye"
                initial={{ opacity: 0, scale: 0.7, rotate: 15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: -15 }}
                transition={{ duration: 0.15 }}
              >
                <Eye className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
