'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  Lock,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Clock,
  Monitor,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import SectionHeader from '@/components/dashboard/section-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ─────────────────────────── animations ─────────────────────── */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

/* ─────────────────────────── schema ─────────────────────────── */

const passwordSchema = z
  .object({
    current: z.string().min(1, 'Current password is required'),
    next: z.string().min(8, 'At least 8 characters'),
    confirm: z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.next === d.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  });

type PasswordForm = z.infer<typeof passwordSchema>;

/* ─────────────────────────── mock data ─────────────────────── */

interface Session {
  id: string;
  device: string;
  type: 'desktop' | 'mobile';
  browser: string;
  location: string;
  time: string;
  current: boolean;
}

const SESSIONS: Session[] = [
  {
    id: 's1',
    device: 'MacBook Pro',
    type: 'desktop',
    browser: 'Chrome',
    location: 'New York, US',
    time: 'Now',
    current: true,
  },
  {
    id: 's2',
    device: 'iPhone 14',
    type: 'mobile',
    browser: 'Safari',
    location: 'New York, US',
    time: '2 days ago',
    current: false,
  },
  {
    id: 's3',
    device: 'Windows PC',
    type: 'desktop',
    browser: 'Edge',
    location: 'Los Angeles, US',
    time: '1 week ago',
    current: false,
  },
];

interface LoginEvent {
  id: string;
  date: string;
  device: string;
  location: string;
  success: boolean;
}

const LOGIN_HISTORY: LoginEvent[] = [
  { id: 'l1', date: 'May 21, 2026 · 08:30 AM', device: 'MacBook Pro · Chrome', location: 'New York, US', success: true },
  { id: 'l2', date: 'May 20, 2026 · 09:14 PM', device: 'iPhone 14 · Safari', location: 'New York, US', success: true },
  { id: 'l3', date: 'May 19, 2026 · 03:52 PM', device: 'Windows PC · Edge', location: 'Los Angeles, US', success: false },
  { id: 'l4', date: 'May 18, 2026 · 11:07 AM', device: 'MacBook Pro · Chrome', location: 'New York, US', success: true },
  { id: 'l5', date: 'May 17, 2026 · 07:45 PM', device: 'iPhone 14 · Safari', location: 'New York, US', success: true },
];

/* ─────────────────────────── sub-components ─────────────────── */

function PasswordInput({
  id,
  label,
  placeholder,
  error,
  registration,
}: {
  id: string;
  label: string;
  placeholder?: string;
  error?: string;
  registration: any;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          placeholder={placeholder ?? '••••••••'}
          {...registration}
          className={cn(
            'glass-input w-full pl-10 pr-10 py-2.5 text-sm rounded-xl',
            error && 'border-red-500/60 focus:ring-red-500/40',
          )}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && <p className="text-xs text-red-400 mt-0.5">{error}</p>}
    </div>
  );
}

/* ─────────────────────────── main page ─────────────────────── */

export default function SecurityPage() {
  // password form success
  const [pwSuccess, setPwSuccess] = useState(false);

  // 2FA state
  const [twoFaStep, setTwoFaStep] = useState<'idle' | 'qr' | 'success'>('idle');
  const [verifyCode, setVerifyCode] = useState('');

  // sessions
  const [sessions, setSessions] = useState<Session[]>(SESSIONS);

  /* password form */
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>({ resolver: zodResolver(passwordSchema) });

  const onPasswordSubmit = async (_data: PasswordForm) => {
    await new Promise((r) => setTimeout(r, 1200));
    setPwSuccess(true);
    reset();
    setTimeout(() => setPwSuccess(false), 4000);
  };

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="relative min-h-screen p-6 max-w-3xl mx-auto">
      <SectionHeader
        title="Security"
        subtitle="Manage your password, two-factor authentication, and active sessions."
        icon={<Shield className="w-5 h-5 text-violet-400" />}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 flex flex-col gap-6"
      >
        {/* ── Change Password ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Key className="w-4 h-4 text-violet-400" />
                Change Password
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <AnimatePresence mode="wait">
                {pwSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-6 gap-3"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                    </div>
                    <p className="text-sm font-medium text-emerald-400">Password updated successfully!</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onPasswordSubmit)}
                    className="flex flex-col gap-4"
                  >
                    <PasswordInput
                      id="current-password"
                      label="Current Password"
                      registration={register('current')}
                      error={errors.current?.message}
                    />
                    <PasswordInput
                      id="new-password"
                      label="New Password"
                      placeholder="Min. 8 characters"
                      registration={register('next')}
                      error={errors.next?.message}
                    />
                    <PasswordInput
                      id="confirm-password"
                      label="Confirm New Password"
                      registration={register('confirm')}
                      error={errors.confirm?.message}
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="auth-cta mt-2 self-start px-6"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Saving…
                        </span>
                      ) : (
                        'Update Password'
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Two-Factor Auth ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Smartphone className="w-4 h-4 text-fuchsia-400" />
                Two-Factor Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <AnimatePresence mode="wait">
                {twoFaStep === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">2FA is disabled</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => setTwoFaStep('qr')}
                      className="auth-cta shrink-0"
                    >
                      Enable 2FA
                    </Button>
                  </motion.div>
                )}

                {twoFaStep === 'qr' && (
                  <motion.div
                    key="qr"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-4"
                  >
                    <p className="text-sm text-muted-foreground">
                      Scan this QR code with your authenticator app (e.g. Google Authenticator).
                    </p>
                    {/* mock QR code grid */}
                    <div className="mx-auto w-40 h-40 p-2 bg-white rounded-xl grid grid-cols-10 grid-rows-10 gap-px">
                      {Array.from({ length: 100 }).map((_, i) => (
                        <div
                          key={i}
                          className="rounded-[1px]"
                          style={{
                            backgroundColor:
                              [0, 1, 7, 8, 9, 10, 17, 18, 20, 22, 25, 30, 33, 40, 44, 50, 55, 60, 63, 70, 72, 77, 80, 81, 82, 89, 90, 91, 98, 99].includes(i)
                                ? '#111'
                                : '#fff',
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-center text-muted-foreground">
                      Or enter code manually: <span className="font-mono text-violet-400">AURCM-7X2K-9PQN-3LFD</span>
                    </p>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-medium text-muted-foreground">
                        Enter 6-digit verification code
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={verifyCode}
                        onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="000000"
                        className="glass-input text-center text-2xl tracking-[0.4em] font-mono w-44 mx-auto py-3 rounded-xl"
                      />
                    </div>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 border-border/60"
                        onClick={() => { setTwoFaStep('idle'); setVerifyCode(''); }}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="flex-1 auth-cta"
                        disabled={verifyCode.length !== 6}
                        onClick={() => setTwoFaStep('success')}
                      >
                        Verify & Enable
                      </Button>
                    </div>
                  </motion.div>
                )}

                {twoFaStep === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-4 py-2"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                    </div>
                    <p className="text-sm font-semibold text-emerald-400">2FA Enabled!</p>
                    <div className="w-full bg-white/5 border border-border/40 rounded-xl p-4">
                      <p className="text-xs font-medium text-muted-foreground mb-2">
                        Recovery Codes — save these securely:
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['AUR-83X2-KPQ9', 'AUR-71LF-NM4D', 'AUR-20CW-JR6T', 'AUR-95VB-QK8Z', 'AUR-14HE-YN3S', 'AUR-60PX-DW7A'].map((code) => (
                          <code key={code} className="text-xs font-mono text-violet-300 bg-violet-950/30 px-2 py-1 rounded-md">
                            {code}
                          </code>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Active Sessions ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Monitor className="w-4 h-4 text-violet-400" />
                Active Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <AnimatePresence>
                {sessions.map((s) => (
                  <motion.div
                    key={s.id}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-between gap-4 py-3 border-b border-border/40 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/5 border border-border/50 flex items-center justify-center shrink-0">
                        {s.type === 'mobile' ? (
                          <Smartphone className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Monitor className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground">
                            {s.device} · {s.browser}
                          </p>
                          {s.current && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {s.location} · {s.time}
                        </p>
                      </div>
                    </div>
                    {!s.current && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => revokeSession(s.id)}
                        className="text-xs border-border/50 text-red-400 hover:text-red-300 hover:border-red-500/50"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-1" />
                        Revoke
                      </Button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Login History ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Clock className="w-4 h-4 text-fuchsia-400" />
                Login History
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              {LOGIN_HISTORY.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-4 py-3 border-b border-border/40 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full shrink-0',
                        ev.success ? 'bg-emerald-400' : 'bg-red-400',
                      )}
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{ev.device}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{ev.location}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">{ev.date}</p>
                    <span
                      className={cn(
                        'text-[10px] font-semibold',
                        ev.success ? 'text-emerald-400' : 'text-red-400',
                      )}
                    >
                      {ev.success ? 'Success' : 'Failed'}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
