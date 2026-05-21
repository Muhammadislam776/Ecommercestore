'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import type { Route } from 'next';
import { Mail, Loader2, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { signInSchema, type SignInInput } from '@/lib/auth-schemas';
import { SocialButtons } from '@/components/auth/social-buttons';
import { PasswordInput } from '@/components/auth/password-input';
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

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/account';
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema)
  });

  const onSubmit = async (data: SignInInput) => {
    setAuthError(null);
    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false
      });

      if (result?.error) {
        setAuthError('Invalid email or password. Please try again.');
        return;
      }

      router.push(callbackUrl as Route);
      router.refresh();
    } catch {
      setAuthError('Something went wrong. Please try again.');
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-600/30">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-medium text-white/40">Welcome back</span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-white">
          Sign in to your account
        </h1>
        <p className="text-sm text-white/45">
          Access your orders, wishlist, and exclusive member benefits.
        </p>
      </motion.div>

      {/* Social buttons */}
      <motion.div variants={itemVariants}>
        <SocialButtons callbackUrl={callbackUrl} label="continue" />
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} className="relative flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-widest text-white/30">
          or continue with email
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <motion.div variants={itemVariants}>
          <FormFieldWrapper id="email" label="Email Address" error={errors.email?.message}>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                aria-describedby={errors.email ? 'email-error' : undefined}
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
          <FormFieldWrapper id="password" label="Password" error={errors.password?.message}>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              placeholder="••••••••"
              error={!!errors.password}
              aria-describedby={errors.password ? 'password-error' : undefined}
              {...register('password')}
            />
          </FormFieldWrapper>

          {/* Forgot password link */}
          <div className="mt-2 flex justify-end">
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-violet-400 transition-colors hover:text-violet-300"
            >
              Forgot your password?
            </Link>
          </div>
        </motion.div>

        {/* Auth error */}
        <AnimatePresence mode="wait">
          {authError && (
            <motion.div
              key="auth-error"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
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

        {/* Submit button */}
        <motion.div variants={itemVariants}>
          <button
            id="signin-submit"
            type="submit"
            disabled={isSubmitting}
            className="auth-cta auth-cta-shimmer relative flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing in…</span>
              </>
            ) : (
              <>
                <span>Sign in</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </motion.div>
      </form>

      {/* Sign up link */}
      <motion.p variants={itemVariants} className="text-center text-sm text-white/35">
        Don&apos;t have an account?{' '}
        <Link
          href="/sign-up"
          className="font-semibold text-violet-400 underline-offset-2 transition-colors hover:text-violet-300 hover:underline"
        >
          Create one free
        </Link>
      </motion.p>
    </motion.div>
  );
}
