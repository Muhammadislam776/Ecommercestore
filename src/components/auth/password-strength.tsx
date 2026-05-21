'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Strength = 0 | 1 | 2 | 3 | 4;

function getStrength(password: string): Strength {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4) as Strength;
}

const labels: Record<Strength, string> = {
  0: '',
  1: 'Weak',
  2: 'Fair',
  3: 'Good',
  4: 'Strong'
};

const segmentColors: Record<Strength, string[]> = {
  0: ['bg-white/10', 'bg-white/10', 'bg-white/10', 'bg-white/10'],
  1: ['bg-rose-500', 'bg-white/10', 'bg-white/10', 'bg-white/10'],
  2: ['bg-orange-400', 'bg-orange-400', 'bg-white/10', 'bg-white/10'],
  3: ['bg-yellow-400', 'bg-yellow-400', 'bg-yellow-400', 'bg-white/10'],
  4: ['bg-emerald-400', 'bg-emerald-400', 'bg-emerald-400', 'bg-emerald-400']
};

const labelColors: Record<Strength, string> = {
  0: 'text-white/30',
  1: 'text-rose-400',
  2: 'text-orange-400',
  3: 'text-yellow-400',
  4: 'text-emerald-400'
};

type PasswordStrengthProps = {
  password: string;
  className?: string;
};

export function PasswordStrength({ password, className }: PasswordStrengthProps) {
  const strength = getStrength(password);

  if (!password) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      className={cn('space-y-2', className)}
    >
      {/* Segment bar */}
      <div className="flex gap-1.5">
        {segmentColors[strength].map((color, i) => (
          <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={cn('h-full rounded-full', color)}
              initial={{ width: 0 }}
              animate={{ width: i < strength ? '100%' : '0%' }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: 'easeOut' }}
            />
          </div>
        ))}
      </div>

      {/* Label */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-white/35">Password strength</p>
        <motion.p
          key={strength}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn('text-xs font-semibold', labelColors[strength])}
        >
          {labels[strength]}
        </motion.p>
      </div>
    </motion.div>
  );
}
