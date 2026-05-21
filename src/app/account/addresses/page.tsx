'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Plus,
  Home,
  Building2,
  Pencil,
  Trash2,
  Check,
  Star,
} from 'lucide-react';
import { mockAddresses, type DashAddress } from '@/lib/dashboard-data';
import { SectionHeader } from '@/components/dashboard/section-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ─── Helpers ─────────────────────────────────────────────── */

function getLabelIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower === 'home') return <Home className="h-3.5 w-3.5" />;
  if (lower === 'office') return <Building2 className="h-3.5 w-3.5" />;
  return <MapPin className="h-3.5 w-3.5" />;
}

/* ─── Animation variants ─────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.93, y: -12, transition: { duration: 0.22 } },
};

const formVariants = {
  hidden: { opacity: 0, height: 0, marginTop: 0 },
  visible: { opacity: 1, height: 'auto', marginTop: 24, transition: { duration: 0.38, ease: 'easeInOut' } },
  exit: { opacity: 0, height: 0, marginTop: 0, transition: { duration: 0.28, ease: 'easeInOut' } },
};

/* ─── Form field component ───────────────────────────────── */

function GlassInput({
  id,
  label,
  required,
  placeholder,
  value,
  onChange,
  type = 'text',
}: {
  id: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
        {label}
        {required && <span className="ml-1 text-violet-400">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="glass-input w-full rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 focus:outline-none"
      />
    </div>
  );
}

/* ─── Blank form state ───────────────────────────────────── */

const blankForm = {
  label: '',
  name: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
};

type FormState = typeof blankForm;

/* ─── Page ───────────────────────────────────────────────── */

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<DashAddress[]>(mockAddresses);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(blankForm);
  const [editId, setEditId] = useState<string | null>(null);

  /* field setter helper */
  function set<K extends keyof FormState>(key: K) {
    return (value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSetDefault(id: string) {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }

  function handleDelete(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  function handleEdit(addr: DashAddress) {
    setEditId(addr.id);
    setForm({
      label: addr.label,
      name: addr.name,
      phone: addr.phone ?? '',
      line1: addr.line1,
      line2: addr.line2 ?? '',
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: addr.country,
    });
    setShowForm(true);
  }

  function handleSave() {
    if (!form.label || !form.name || !form.line1 || !form.city) return;

    if (editId) {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === editId
            ? {
                ...a,
                label: form.label,
                name: form.name,
                phone: form.phone || undefined,
                line1: form.line1,
                line2: form.line2 || undefined,
                city: form.city,
                state: form.state,
                postalCode: form.postalCode,
                country: form.country,
              }
            : a
        )
      );
    } else {
      const newAddr: DashAddress = {
        id: `addr_${Date.now()}`,
        label: form.label,
        name: form.name,
        phone: form.phone || undefined,
        line1: form.line1,
        line2: form.line2 || undefined,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
        isDefault: addresses.length === 0,
      };
      setAddresses((prev) => [...prev, newAddr]);
    }

    setForm(blankForm);
    setEditId(null);
    setShowForm(false);
  }

  function handleCancel() {
    setForm(blankForm);
    setEditId(null);
    setShowForm(false);
  }

  return (
    <div className="space-y-8 py-2">
      {/* ── Header ──────────────────────────────────────── */}
      <SectionHeader
        title="Saved Addresses"
        subtitle="Manage your delivery locations"
        action={
          <button
            onClick={() => {
              setEditId(null);
              setForm(blankForm);
              setShowForm((v) => !v);
            }}
            className={cn(
              'auth-cta auth-cta-shimmer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/25 transition-all duration-200',
              showForm && !editId && 'opacity-70'
            )}
          >
            <Plus className="h-4 w-4" />
            Add Address
          </button>
        }
      />

      {/* ── Add / Edit form ─────────────────────────────── */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            key="address-form"
            variants={formVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="glass-auth rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3 pb-2 border-b border-white/8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 border border-violet-500/30">
                  <MapPin className="h-4.5 w-4.5 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {editId ? 'Edit Address' : 'New Address'}
                  </p>
                  <p className="text-xs text-foreground/40">
                    {editId ? 'Update the details below' : 'Fill in your delivery details'}
                  </p>
                </div>
              </div>

              {/* Form grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <GlassInput
                  id="addr-label"
                  label="Label"
                  required
                  placeholder="Home, Office, etc."
                  value={form.label}
                  onChange={set('label')}
                />
                <GlassInput
                  id="addr-name"
                  label="Full Name"
                  required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={set('name')}
                />
                <GlassInput
                  id="addr-phone"
                  label="Phone"
                  placeholder="+1 555-0100"
                  value={form.phone}
                  onChange={set('phone')}
                  type="tel"
                />
                <GlassInput
                  id="addr-line1"
                  label="Address Line 1"
                  required
                  placeholder="123 Main Street"
                  value={form.line1}
                  onChange={set('line1')}
                />
                <GlassInput
                  id="addr-line2"
                  label="Address Line 2"
                  placeholder="Suite 100, Apt 4B (optional)"
                  value={form.line2}
                  onChange={set('line2')}
                />
                <GlassInput
                  id="addr-city"
                  label="City"
                  required
                  placeholder="New York"
                  value={form.city}
                  onChange={set('city')}
                />
                <GlassInput
                  id="addr-state"
                  label="State / Province"
                  placeholder="NY"
                  value={form.state}
                  onChange={set('state')}
                />
                <GlassInput
                  id="addr-postal"
                  label="Postal Code"
                  placeholder="10001"
                  value={form.postalCode}
                  onChange={set('postalCode')}
                />
                <div className="sm:col-span-2">
                  <GlassInput
                    id="addr-country"
                    label="Country"
                    placeholder="United States"
                    value={form.country}
                    onChange={set('country')}
                  />
                </div>
              </div>

              {/* Form actions */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={handleSave}
                  className="auth-cta auth-cta-shimmer inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
                >
                  <Check className="h-4 w-4" />
                  {editId ? 'Save Changes' : 'Save Address'}
                </button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  className="rounded-full text-sm text-foreground/50 hover:text-foreground hover:bg-foreground/8"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Address grid ────────────────────────────────── */}
      {addresses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center gap-5 py-20 text-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-500/10 border border-violet-500/20">
            <MapPin className="h-9 w-9 text-violet-400/60" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-foreground">No saved addresses</h3>
            <p className="text-sm text-foreground/40 max-w-xs">
              Add a delivery address to speed up checkout next time.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {addresses.map((addr) => (
              <motion.div key={addr.id} layout variants={cardVariants} exit="exit">
                <Card
                  className={cn(
                    'relative overflow-hidden border bg-card/80 backdrop-blur-sm p-5 transition-all duration-300 hover:shadow-lg',
                    addr.isDefault
                      ? 'border-violet-500/40 shadow-md shadow-violet-500/10 hover:shadow-violet-500/20'
                      : 'border-border/60 hover:border-violet-500/25 hover:shadow-violet-500/8'
                  )}
                >
                  {/* Subtle glow for default */}
                  {addr.isDefault && (
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.07),transparent_60%)]" />
                  )}

                  {/* ── Card header ──────────────────── */}
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
                        {getLabelIcon(addr.label)}
                        {addr.label}
                      </span>
                    </div>

                    {addr.isDefault && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/25 px-3 py-1 text-xs font-semibold text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        Default
                      </span>
                    )}
                  </div>

                  {/* ── Address details ───────────────── */}
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-foreground">{addr.name}</p>
                    <p className="text-foreground/60">{addr.line1}</p>
                    {addr.line2 && <p className="text-foreground/60">{addr.line2}</p>}
                    <p className="text-foreground/60">
                      {addr.city}, {addr.state} {addr.postalCode}
                    </p>
                    <p className="text-foreground/60">{addr.country}</p>
                    {addr.phone && (
                      <p className="pt-1 text-xs text-foreground/40 font-mono">{addr.phone}</p>
                    )}
                  </div>

                  {/* ── Card actions ─────────────────── */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/40 pt-4">
                    {!addr.isDefault && (
                      <button
                        onClick={() => handleSetDefault(addr.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold text-violet-300 transition-all duration-200 hover:bg-violet-500/20 hover:border-violet-500/50"
                      >
                        <Star className="h-3 w-3" />
                        Set as Default
                      </button>
                    )}

                    <div className="ml-auto flex items-center gap-1.5">
                      <button
                        onClick={() => handleEdit(addr)}
                        aria-label="Edit address"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-foreground/50 transition-all duration-200 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-400"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(addr.id)}
                        aria-label="Delete address"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-foreground/50 transition-all duration-200 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
