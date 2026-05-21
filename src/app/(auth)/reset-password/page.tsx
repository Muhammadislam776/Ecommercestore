'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import type { Route } from 'next';
import { KeyRound, Loader2, AlertCircle, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { resetPasswordSchema, type ResetPasswordInput } from '@/lib/auth-schemas';
import { PasswordInput } from '@/components/auth/password-input';
import { PasswordStrength } from '@/components/auth/password-strength';
import { FormFieldWrapper } from '@/components/auth/form-field-wrapper';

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

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';

  const [success, setSuccess] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token }
  });

  const passwordValue = watch('password', '');

  // Invalid / missing token guard
  if (!token) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-center"
      >
        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/15 ring-1 ring-rose-500/30">
            <AlertCircle className="h-8 w-8 text-rose-400" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-white">Invalid reset link</h1>
          <p className="text-sm text-white/45">
            This password reset link is invalid or has expired. Please request a new one.
          </p>
        </div>
        <Link
          href="/forgot-password"
          className="auth-cta auth-cta-shimmer inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white"
        >
          Request new link
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    );
  }

  const onSubmit = async (data: ResetPasswordInput) => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: data.token, password: data.password })
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const msg = body?.error ?? '';
        if (msg.toLowerCase().includes('expired') || msg.toLowerCase().includes('invalid')) {
          setAuthError('This reset link has expired or already been used. Please request a new one.');
        } else {
          setAuthError(msg || 'Failed to reset password. Please try again.');
        }
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/sign-in' as Route);
      }, 2500);
    } catch {
      setAuthError('Something went wrong. Please try again.');
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!success ? (
        /* ── Form state ── */
        <motion.div
          key="form"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
          className="w-full space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="space-y-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 ring-1 ring-violet-500/30">
              <KeyRound className="h-6 w-6 text-violet-400" />
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">
              Set new password
            </h1>
            <p className="text-sm leading-relaxed text-white/45">
              Choose a strong, unique password that you don&apos;t use anywhere else.
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Hidden token field */}
            <input type="hidden" {...register('token')} />

            <motion.div variants={itemVariants} className="space-y-2">
              <FormFieldWrapper
                id="new-password"
                label="New Password"
                error={errors.password?.message}
              >
                <PasswordInput
                  id="new-password"
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  autoFocus
                  error={!!errors.password}
                  {...register('password')}
                />
              </FormFieldWrapper>

              {/* Strength meter */}
              <AnimatePresence>
                {passwordValue && <PasswordStrength password={passwordValue} />}
              </AnimatePresence>
            </motion.div>

            <motion.div variants={itemVariants}>
              <FormFieldWrapper
                id="confirm-new-password"
                label="Confirm New Password"
                error={errors.confirmPassword?.message}
              >
                <PasswordInput
                  id="confirm-new-password"
                  autoComplete="new-password"
                  placeholder="Repeat your new password"
                  error={!!errors.confirmPassword}
                  {...register('confirmPassword')}
                />
              </FormFieldWrapper>
            </motion.div>

            {/* Requirements hint */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl border border-white/8 bg-white/4 p-4"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/30">
                Password requirements
              </p>
              <ul className="space-y-1 text-xs text-white/40">
                {[
                  ['At least 8 characters', passwordValue.length >= 8],
                  ['One uppercase letter', /[A-Z]/.test(passwordValue)],
                  ['One number', /[0-9]/.test(passwordValue)]
                ].map(([req, met]) => (
                  <li
                    key={req as string}
                    className={`flex items-center gap-2 transition-colors duration-300 ${met ? 'text-emerald-400' : ''}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${met ? 'bg-emerald-400' : 'bg-white/20'}`} />
                    {req as string}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Auth error */}
            <AnimatePresence mode="wait">
              {authError && (
                <motion.div
                  key="reset-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-start gap-3 overflow-hidden rounded-xl border border-rose-500/20 bg-rose-500/8 p-4"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <div className="space-y-1">
                    <p className="text-sm text-rose-300">{authError}</p>
                    {authError.includes('expired') && (
                      <Link
                        href="/forgot-password"
                        className="text-xs font-medium text-violet-400 hover:text-violet-300"
                      >
                        Request a new reset link →
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div variants={itemVariants}>
              <button
                id="reset-submit"
                type="submit"
                disabled={isSubmitting}
                className="auth-cta auth-cta-shimmer relative flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Updating password…</span>
                  </>
                ) : (
                  <>
                    <span>Reset password</span>
                    <ArrowRight className="h-4 w-4" />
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
          className="w-full space-y-6 text-center"
        >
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

          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">Password updated!</h2>
            <p className="text-sm text-white/45">
              Your password has been changed successfully. Redirecting you to sign in…
            </p>
          </div>

          {/* Auto-redirect progress */}
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.5, ease: 'linear' }}
            />
          </div>

          <Link
            href="/sign-in"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            Go to sign in
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
