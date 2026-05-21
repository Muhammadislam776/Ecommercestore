'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import type { Route } from 'next';
import { Mail, User, Loader2, AlertCircle, ArrowRight, UserPlus } from 'lucide-react';
import { signUpSchema, type SignUpInput } from '@/lib/auth-schemas';
import { SocialButtons } from '@/components/auth/social-buttons';
import { PasswordInput } from '@/components/auth/password-input';
import { PasswordStrength } from '@/components/auth/password-strength';
import { FormFieldWrapper } from '@/components/auth/form-field-wrapper';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

export default function SignUpPage() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { terms: false }
  });

  const passwordValue = watch('password', '');

  const onSubmit = async (data: SignUpInput) => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/sign-up', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setAuthError(body.error ?? 'Registration failed. Please try again.');
        return;
      }

      router.push('/sign-in?registered=1' as Route);
    } catch {
      setAuthError('Something went wrong. Please try again.');
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full space-y-7"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-600/30">
            <UserPlus className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-medium text-white/40">Join LuxeStore</span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-white">
          Create your account
        </h1>
        <p className="text-sm text-white/45">
          Unlock exclusive deals, faster checkout, and order tracking.
        </p>
      </motion.div>

      {/* Social buttons */}
      <motion.div variants={itemVariants}>
        <SocialButtons callbackUrl="/account" label="signup" />
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} className="relative flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-widest text-white/30">
          or register with email
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <motion.div variants={itemVariants}>
          <FormFieldWrapper id="name" label="Full Name" error={errors.name?.message}>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                {...register('name')}
                className={cn(
                  'glass-input h-12 w-full rounded-xl pl-11 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none',
                  errors.name && 'border-rose-500/60'
                )}
              />
            </div>
          </FormFieldWrapper>
        </motion.div>

        <motion.div variants={itemVariants}>
          <FormFieldWrapper id="email" label="Email Address" error={errors.email?.message}>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                {...register('email')}
                className={cn(
                  'glass-input h-12 w-full rounded-xl pl-11 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none',
                  errors.email && 'border-rose-500/60'
                )}
              />
            </div>
          </FormFieldWrapper>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-2">
          <FormFieldWrapper id="password" label="Password" error={errors.password?.message}>
            <PasswordInput
              id="password"
              autoComplete="new-password"
              placeholder="Min. 8 characters"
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
            id="confirmPassword"
            label="Confirm Password"
            error={errors.confirmPassword?.message}
          >
            <PasswordInput
              id="confirmPassword"
              autoComplete="new-password"
              placeholder="Repeat your password"
              error={!!errors.confirmPassword}
              {...register('confirmPassword')}
            />
          </FormFieldWrapper>
        </motion.div>

        {/* Terms checkbox */}
        <motion.div variants={itemVariants}>
          <label className="flex cursor-pointer items-start gap-3">
            <div className="relative mt-0.5">
              <input
                id="terms"
                type="checkbox"
                {...register('terms')}
                className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-white/20 bg-white/5 transition-colors checked:border-violet-500 checked:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
              />
              {/* Checkmark */}
              <svg
                className="pointer-events-none absolute left-0.5 top-0.5 h-3 w-3 text-white opacity-0 peer-checked:opacity-100"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 6l3 3 5-5" />
              </svg>
            </div>
            <span className="text-xs leading-relaxed text-white/45">
              I agree to the{' '}
              <Link href="/terms" className="font-medium text-violet-400 hover:text-violet-300">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="font-medium text-violet-400 hover:text-violet-300">
                Privacy Policy
              </Link>
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3 w-3" />
              {errors.terms.message}
            </p>
          )}
        </motion.div>

        {/* Auth error */}
        <AnimatePresence mode="wait">
          {authError && (
            <motion.div
              key="auth-error"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-3 overflow-hidden rounded-xl border border-rose-500/20 bg-rose-500/8 p-4"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <p className="text-sm text-rose-300">{authError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit */}
        <motion.div variants={itemVariants}>
          <button
            id="signup-submit"
            type="submit"
            disabled={isSubmitting}
            className="auth-cta auth-cta-shimmer relative flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Creating account…</span>
              </>
            ) : (
              <>
                <span>Create account</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </motion.div>
      </form>

      {/* Sign in link */}
      <motion.p variants={itemVariants} className="text-center text-sm text-white/35">
        Already have an account?{' '}
        <Link
          href="/sign-in"
          className="font-semibold text-violet-400 underline-offset-2 transition-colors hover:text-violet-300 hover:underline"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
