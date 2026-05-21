'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Globe,
  Bell,
  Palette,
  Trash2,
  AlertTriangle,
  Moon,
  Sun,
  Check,
  ChevronRight,
  CreditCard,
} from 'lucide-react';
import SectionHeader from '@/components/dashboard/section-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ─────────────────────────── helpers ─────────────────────────── */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

/* ─────────────────────────── sub-components ──────────────────── */

function SelectField({
  label,
  icon: Icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/40 last:border-0">
      <div className="flex items-center gap-3 text-sm text-muted-foreground min-w-0">
        <Icon className="w-4 h-4 text-violet-400 shrink-0" />
        <span className="font-medium text-foreground">{label}</span>
      </div>
      <div className="relative shrink-0">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'appearance-none pl-3 pr-8 py-2 rounded-lg text-sm font-medium',
            'bg-white/5 border border-border/60 text-foreground',
            'focus:outline-none focus:ring-2 focus:ring-violet-500/60',
            'cursor-pointer transition-all hover:bg-white/10',
          )}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-zinc-900">
              {o.label}
            </option>
          ))}
        </select>
        <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground rotate-90 pointer-events-none" />
      </div>
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  icon: Icon,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/40 last:border-0">
      <div className="flex items-start gap-3 min-w-0">
        {Icon && <Icon className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />}
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          {description && (
            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
      </div>

      {/* pill toggle */}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex w-11 h-6 rounded-full shrink-0 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:ring-offset-2 focus:ring-offset-background',
          checked
            ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500'
            : 'bg-white/10 border border-border/60',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300',
            checked ? 'translate-x-5' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
}

/* ─────────────────────────── main page ──────────────────────── */

export default function SettingsPage() {
  // preferences
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('usd');
  const [timezone, setTimezone] = useState('utc-5');

  // appearance
  const [darkMode, setDarkMode] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [marketing, setMarketing] = useState(false);

  // ui state
  const [showSaved, setShowSaved] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const triggerSaved = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const handlePreferenceChange = (setter: (v: any) => void) => (v: any) => {
    setter(v);
    triggerSaved();
  };

  return (
    <div className="relative min-h-screen p-6 max-w-3xl mx-auto">
      {/* saved toast */}
      <AnimatePresence>
        {showSaved && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-medium shadow-xl shadow-violet-900/30"
          >
            <Check className="w-4 h-4" />
            Preferences saved
          </motion.div>
        )}
      </AnimatePresence>

      <SectionHeader
        title="Account Settings"
        icon={<Settings className="w-5 h-5 text-violet-400" />}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 flex flex-col gap-6"
      >
        {/* ── Preferences ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Globe className="w-4 h-4 text-violet-400" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <SelectField
                label="Language"
                icon={Globe}
                value={language}
                onChange={handlePreferenceChange(setLanguage)}
                options={[
                  { label: 'English', value: 'en' },
                  { label: 'Spanish', value: 'es' },
                  { label: 'French', value: 'fr' },
                ]}
              />
              <SelectField
                label="Currency"
                icon={CreditCard}
                value={currency}
                onChange={handlePreferenceChange(setCurrency)}
                options={[
                  { label: 'USD ($)', value: 'usd' },
                  { label: 'EUR (€)', value: 'eur' },
                  { label: 'GBP (£)', value: 'gbp' },
                ]}
              />
              <SelectField
                label="Timezone"
                icon={Bell}
                value={timezone}
                onChange={handlePreferenceChange(setTimezone)}
                options={[
                  { label: 'UTC-5 (Eastern)', value: 'utc-5' },
                  { label: 'UTC-6 (Central)', value: 'utc-6' },
                  { label: 'UTC-8 (Pacific)', value: 'utc-8' },
                  { label: 'UTC+0 (GMT)', value: 'utc+0' },
                  { label: 'UTC+1 (CET)', value: 'utc+1' },
                ]}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Appearance ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/[0.03] border border-border/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-border/40">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold">
                <Palette className="w-4 h-4 text-fuchsia-400" />
                Appearance & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <ToggleSwitch
                checked={darkMode}
                onChange={(v) => { setDarkMode(v); triggerSaved(); }}
                label="Dark Mode"
                description="Use the dark theme across your dashboard"
                icon={darkMode ? Moon : Sun}
              />
              <ToggleSwitch
                checked={newsletter}
                onChange={(v) => { setNewsletter(v); triggerSaved(); }}
                label="Newsletter Subscription"
                description="Receive our weekly curated picks and style news"
                icon={Bell}
              />
              <ToggleSwitch
                checked={marketing}
                onChange={(v) => { setMarketing(v); triggerSaved(); }}
                label="Marketing Emails"
                description="Get personalised deals, flash sales, and promotions"
                icon={Bell}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Danger Zone ── */}
        <motion.div variants={itemVariants}>
          <Card className="bg-red-950/20 border border-red-500/40 backdrop-blur-sm rounded-2xl overflow-hidden">
            <CardHeader className="pb-2 border-b border-red-500/20">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold text-red-400">
                <AlertTriangle className="w-4 h-4" />
                Danger Zone
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Delete Account</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                    Permanently remove your account and all associated data. This action cannot
                    be undone.
                  </p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowConfirm(true)}
                  className="shrink-0 flex items-center gap-1.5 bg-red-600/80 hover:bg-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* ── Confirm Dialog ── */}
      <AnimatePresence>
        {showConfirm && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowConfirm(false)}
            />
            <motion.div
              key="dialog"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 24 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md bg-zinc-900/95 border border-red-500/40 rounded-2xl p-6 shadow-2xl shadow-red-900/20">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 mx-auto mb-4">
                  <AlertTriangle className="w-7 h-7 text-red-400" />
                </div>
                <h2 className="text-lg font-bold text-center text-foreground mb-1">
                  Delete your account?
                </h2>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  This will permanently erase your profile, order history, saved addresses,
                  and all personal data. <strong className="text-red-400">This cannot be undone.</strong>
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-border/60"
                    onClick={() => setShowConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    onClick={() => setShowConfirm(false)}
                  >
                    <Trash2 className="w-4 h-4 mr-1.5" />
                    Yes, delete
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
