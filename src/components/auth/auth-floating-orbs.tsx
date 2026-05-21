'use client';

import { motion } from 'framer-motion';

export function AuthFloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Orb 1 — Violet, top-left */}
      <motion.div
        className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.55) 0%, rgba(124, 58, 237, 0.15) 50%, transparent 70%)',
          filter: 'blur(40px)'
        }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -60, 25, 0],
          scale: [1, 1.15, 0.9, 1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      {/* Orb 2 — Rose/Pink, bottom-right */}
      <motion.div
        className="absolute -bottom-32 -right-16 h-[480px] w-[480px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(236, 72, 153, 0.45) 0%, rgba(236, 72, 153, 0.12) 50%, transparent 70%)',
          filter: 'blur(50px)'
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 0.88, 1]
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5
        }}
      />

      {/* Orb 3 — Indigo, center */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 70%)',
          filter: 'blur(35px)'
        }}
        animate={{
          x: [0, 25, -35, 0],
          y: [0, -30, 45, 0],
          scale: [1, 0.92, 1.12, 1]
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3
        }}
      />

      {/* Orb 4 — Fuchsia, top-right */}
      <motion.div
        className="absolute -right-12 top-1/3 h-[200px] w-[200px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(192, 38, 211, 0.4) 0%, rgba(192, 38, 211, 0.1) 60%, transparent 80%)',
          filter: 'blur(30px)'
        }}
        animate={{
          x: [0, -20, 10, 0],
          y: [0, 30, -20, 0],
          scale: [1, 1.2, 0.85, 1]
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.8
        }}
      />
    </div>
  );
}
