'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowLeft, Loader2, SendHorizonal, CheckCircle2 } from 'lucide-react';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/auth-schemas';
import { FormFieldWrapper } from '@/components/auth/form-field-wrapper';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

export default function ForgotPasswordPage() {
  const [success, setSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema)
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email })
      });
      // Always show success to avoid email enumeration
      setSubmittedEmail(data.email);
      setSuccess(true);
    } catch {
      // Still show success for security
      setSubmittedEmail(data.email);
      setSuccess(true);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full space-y-8"
    >
      <AnimatePresence mode="wait">
        {!success ? (
          /* ── Form state ── */
          <motion.div
            key="form"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
            className="space-y-8"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="space-y-3">
              {/* Lock icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 ring-1 ring-violet-500/30">
                <Mail className="h-6 w-6 text-violet-400" />
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white">
                Forgot password?
              </h1>
              <p className="text-sm leading-relaxed text-white/45">
                No worries — enter your email and we&apos;ll send you a secure reset link within
                minutes.
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <motion.div variants={itemVariants}>
                <FormFieldWrapper
                  id="forgot-email"
                  label="Email Address"
                  error={errors.email?.message}
                >
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                    <input
                      id="forgot-email"
                      type="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      autoFocus
                      {...register('email')}
                      className={cn(
                        'glass-input h-12 w-full rounded-xl pl-11 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none',
                        errors.email && 'border-rose-500/60'
                      )}
                    />
                  </div>
                </FormFieldWrapper>
              </motion.div>

              <motion.div variants={itemVariants}>
                <button
                  id="forgot-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="auth-cta auth-cta-shimmer relative flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending link…</span>
                    </>
                  ) : (
                    <>
                      <SendHorizonal className="h-4 w-4" />
                      <span>Send reset link</span>
                    </>
                  )}
                </button>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="text-center">
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-1.5 text-sm text-white/35 transition-colors hover:text-white/60"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </Link>
            </motion.div>
          </motion.div>
        ) : (
          /* ── Success state ── */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-6 text-center"
          >
            {/* Animated check */}
            <div className="flex justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/20 to-green-500/20 ring-1 ring-emerald-500/30"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.25 }}
                >
                  <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                </motion.div>
              </motion.div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-white">Check your inbox</h2>
              <p className="text-sm leading-relaxed text-white/45">
                We&apos;ve sent a password reset link to{' '}
                <span className="font-semibold text-violet-400">{submittedEmail}</span>.
                It&apos;ll expire in 15 minutes.
              </p>
            </div>

            {/* Tips */}
            <div className="rounded-xl border border-white/8 bg-white/4 p-4 text-left">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/30">
                Didn&apos;t receive it?
              </p>
              <ul className="space-y-1.5 text-xs text-white/40">
                <li>• Check your spam or junk folder</li>
                <li>• Make sure you entered the correct email</li>
                <li>
                  •{' '}
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="font-medium text-violet-400 hover:text-violet-300"
                  >
                    Try again with a different email
                  </button>
                </li>
              </ul>
            </div>

            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1.5 text-sm text-white/35 transition-colors hover:text-white/60"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
