'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, Shield, Truck, RotateCcw, Star } from 'lucide-react';
import { AuthFloatingOrbs } from './auth-floating-orbs';

const features = [
  {
    icon: Truck,
    label: 'Free Shipping',
    description: 'On all orders over $50'
  },
  {
    icon: Shield,
    label: 'Secure Checkout',
    description: '256-bit SSL encryption'
  },
  {
    icon: RotateCcw,
    label: 'Easy Returns',
    description: '30-day hassle-free returns'
  }
];

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3
    }
  }
};

const fadeSlide = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

type AuthPanelLeftProps = {
  heading?: string;
  subheading?: string;
};

export function AuthPanelLeft({
  heading = 'Elevate Your Shopping Experience',
  subheading = 'Join thousands of happy customers discovering premium products with exclusive member benefits.'
}: AuthPanelLeftProps) {
  return (
    <div className="auth-brand-panel relative hidden h-full min-h-screen flex-col justify-between overflow-hidden p-12 lg:flex">
      {/* Animated background orbs */}
      <AuthFloatingOrbs />

      {/* Fine grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Top — Logo */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 flex items-center gap-3"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30">
          <ShoppingBag className="h-5 w-5 text-white" />
        </div>
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Luxe<span className="text-violet-400">Store</span>
        </span>
      </motion.div>

      {/* Center — Headline + Features */}
      <div className="relative z-10 space-y-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          <motion.div variants={fadeSlide} className="space-y-2">
            {/* Rating pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-1 text-xs font-medium text-white/70">4.9 · 50k+ reviews</span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeSlide}
            className="font-display text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl"
          >
            {heading}
          </motion.h1>

          <motion.p variants={fadeSlide} className="max-w-sm text-base leading-relaxed text-white/55">
            {subheading}
          </motion.p>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {features.map((f) => (
            <motion.div
              key={f.label}
              variants={fadeSlide}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/5 p-4 backdrop-blur-sm transition-colors hover:bg-white/8"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40">
                <f.icon className="h-4.5 w-4.5 text-violet-300" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{f.label}</p>
                <p className="text-xs text-white/45">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom — social proof */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 p-4 backdrop-blur-sm">
          {/* Avatar stack */}
          <div className="flex -space-x-2">
            {['#7c3aed', '#a855f7', '#ec4899', '#f43f5e'].map((color, i) => (
              <div
                key={i}
                className="h-8 w-8 rounded-full border-2 border-[#1a0a2e]"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}
              />
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">2,400+ joined this week</p>
            <p className="text-xs text-white/45">Start shopping smarter today</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
