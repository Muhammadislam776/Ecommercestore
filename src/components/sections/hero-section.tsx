'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { commerceHighlights, trustSignals } from '@/lib/constants';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="container grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-3xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-muted-foreground backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-sky-500" />
            Premium commerce infrastructure for ambitious brands
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="max-w-2xl font-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Design-first commerce that feels as premium as the products it sells.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="max-w-2xl text-lg leading-8 text-muted-foreground"
          >
            Built with App Router, Prisma, Auth.js, Stripe, and motion-rich UI patterns to deliver a polished storefront, trusted checkout, and scalable operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <ButtonLink href="/products" size="lg">
              Shop collection <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/account" variant="outline" size="lg">
              View account
            </ButtonLink>
          </motion.div>

          <div className="grid gap-4 pt-4 sm:grid-cols-3">
            {commerceHighlights.map((item) => (
              <div key={item.label} className="rounded-3xl border border-border bg-card/70 p-4 backdrop-blur-xl">
                <div className="text-2xl font-semibold">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            {trustSignals.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 backdrop-blur-xl">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/70 p-4 shadow-glow backdrop-blur-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white dark:from-slate-100 dark:to-slate-300 dark:text-slate-950">
                <div className="text-xs uppercase tracking-[0.25em] text-white/60 dark:text-slate-700">Featured</div>
                <div className="mt-8 text-3xl font-semibold">Apex Runner Pro</div>
                <p className="mt-3 text-sm text-white/70 dark:text-slate-700">Engineered for performance, styled for premium retail.</p>
              </div>
              <div className="grid gap-4">
                <div className="rounded-3xl bg-card p-5">
                  <div className="text-sm text-muted-foreground">Fast checkout</div>
                  <div className="mt-2 text-2xl font-semibold">One flow</div>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-400 p-5 text-slate-950">
                  <div className="text-sm font-medium">Conversion focused</div>
                  <div className="mt-2 text-2xl font-semibold">UX that closes</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}