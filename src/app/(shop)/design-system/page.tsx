'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  FileText,
  MousePointer,
  CreditCard,
  Bell,
  Loader2,
  Trash2,
  Lock,
  Mail,
  User,
  Info,
  ArrowRight,
  ShoppingBag,
  Sliders,
  Eye,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Modal } from '@/components/ui/modal';
import { Drawer } from '@/components/ui/drawer';
import {
  FormField,
  FormInput,
  FormTextarea,
  FormSelect,
  FormSwitch,
  FormCheckbox
} from '@/components/ui/form';
import { toast } from '@/store/toast-store';
import { ProductCard } from '@/components/commerce/product-card';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';

export default function DesignSystemPage() {
  // Modal & Drawer visibility states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Button loading states
  const [buttonsLoading, setButtonsLoading] = useState(false);

  // Interactive Form State
  const [shippingMethod, setShippingMethod] = useState('express');
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    notes: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Product cards visual test
  const demoProduct = products[0]; // Apex Runner Pro
  const secondaryProduct = products[1]; // Nova Carry Bag

  // Handle form change
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Submit form demo
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = 'Full Name is required';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error('Validation Error', 'Please check the highlighted fields.');
    } else {
      toast.success(
        'Form Submitted Successfully!',
        `Thank you ${formData.fullName}, your express shipping order has been registered.`
      );
      // Clear form
      setFormData({ fullName: '', email: '', notes: '' });
      setFormErrors({});
    }
  };

  // Colors tokens schema
  const colors = [
    { name: 'Primary', swatchClass: 'bg-gradient-to-br from-sky-500 to-cyan-400', label: 'var(--primary)', desc: 'Foreground headers & premium default button states' },
    { name: 'Secondary', swatchClass: 'bg-gradient-to-br from-slate-500 to-slate-300', label: 'var(--secondary)', desc: 'Softer action button states and structure background' },
    { name: 'Accent', swatchClass: 'bg-gradient-to-br from-cyan-500 to-emerald-400', label: 'var(--accent)', desc: 'Highlight tags & interactive state highlights' },
    { name: 'Background', swatchClass: 'bg-background border border-border', label: 'var(--background)', desc: 'Canvas backdrop for overall content' },
    { name: 'Card', swatchClass: 'bg-card border border-border', label: 'var(--card)', desc: 'Gloss and glass layout container base' },
    { name: 'Muted', swatchClass: 'bg-muted', label: 'var(--muted)', desc: 'Disabled forms & secondary textual blocks' },
    { name: 'Border', swatchClass: 'bg-border', label: 'var(--border)', desc: 'Hairline grid spacing divider boundaries' },
    { name: 'Ring', swatchClass: 'bg-sky-400 shadow-[0_0_0_8px_rgba(56,189,248,0.12)]', label: 'var(--ring)', desc: 'Interactive focus-state glowing highlights' }
  ];

  return (
    <div className="relative min-h-screen py-12 md:py-20 overflow-hidden grid-noise">
      {/* Background radial gradient overlays */}
      <div className="absolute inset-0 bg-hero-radial opacity-60 pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-violet-500/5 rounded-full blur-[150px] pointer-events-none" />

      <main className="container relative z-10 max-w-6xl space-y-24">
        {/* Header Introduction */}
        <section className="space-y-6 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-500 backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            Visual Architecture Showcase
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-foreground">
            Aurelia Design System
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium">
            An elegant, luxury-grade atomic interface system engineered for minimal luxury storefronts. Inspired by the precise engineering of Apple and the smooth fluid physics of Stripe.
          </p>
        </section>

        {/* 1. Design Tokens and Colors */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <Layers className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">01. Color Palette & Design Tokens</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            A custom color palette that shifts seamlessly between dark and light modes. Powered by clean HSL scale mappings and dynamic HSL blend treatments.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {colors.map((c) => (
              <Card key={c.name} className="overflow-hidden border-border/80 bg-card/60 backdrop-blur-xl">
                <div className={cn('h-24 w-full relative transition-transform duration-300 hover:scale-[1.02]', c.swatchClass)}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent)] opacity-60" />
                </div>
                <CardContent className="p-4 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm">{c.name}</span>
                    <span className="text-[10px] font-mono opacity-50 select-all">{c.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground/80 leading-relaxed font-medium">{c.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Premium effects showcases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="rounded-3xl border border-border/70 p-6 flex flex-col justify-between bg-card/40 backdrop-blur-md shadow-glow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 text-white/20 select-none font-display font-semibold text-8xl leading-none">GL</div>
              <div className="space-y-3 relative z-10">
                <Badge className="border-sky-500/20 bg-sky-500/5 text-sky-500">Premium Effect</Badge>
                <h3 className="font-semibold text-lg">Glassmorphism Overlay</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  High-performance blur layers (`backdrop-blur-xl`) blended with micro-noise textures. Designed for overlays, modals, and sticky components.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between text-xs font-mono text-muted-foreground relative z-10">
                <span>-webkit-backdrop-filter: blur(20px)</span>
                <span>opacity: 78%</span>
              </div>
            </div>

            <div className="rounded-3xl border border-border/70 p-6 flex flex-col justify-between bg-gradient-to-tr from-sky-500/10 via-cyan-400/5 to-transparent backdrop-blur-md shadow-glow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 text-white/20 select-none font-display font-semibold text-8xl leading-none">GR</div>
              <div className="space-y-3 relative z-10">
                <Badge className="border-indigo-500/20 bg-indigo-500/5 text-indigo-500">Theme Overlay</Badge>
                <h3 className="font-semibold text-lg">Radial Spotlight Gradients</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  Subtle, responsive dynamic background lighting that highlights visual focal areas. Enhances brand value without introducing heavy assets.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between text-xs font-mono text-muted-foreground relative z-10">
                <span>radial-gradient(...)</span>
                <span>mix-blend-mode: normal</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Typography scale */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <FileText className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">02. Typography & Hierarchy</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            Two distinct premium typefaces layout: **Sora** brings geometric confidence to headers, while **Manrope** provides exceptional readability for product information.
          </p>

          <div className="rounded-3xl border border-border/60 bg-card/45 p-6 sm:p-8 space-y-8 backdrop-blur-xl">
            {/* Headers showcase */}
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-sky-500 font-semibold block">Sora Display Scale</span>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
                <div className="text-muted-foreground text-xs font-mono">h1. display (4xl+)</div>
                <div className="md:col-span-3 font-display text-4xl font-semibold tracking-tight">Apex Runner Pro</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-t border-border/40 pt-4">
                <div className="text-muted-foreground text-xs font-mono">h2. section (2xl)</div>
                <div className="md:col-span-3 font-display text-2xl font-semibold tracking-tight">Experience Premium Comfort</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-t border-border/40 pt-4">
                <div className="text-muted-foreground text-xs font-mono">h3. catalog (xl)</div>
                <div className="md:col-span-3 font-display text-xl font-semibold tracking-tight">Nova Carry Bag - $159</div>
              </div>
            </div>

            {/* Body showcase */}
            <div className="space-y-4 pt-4 border-t border-border/60">
              <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-500 font-semibold block">Manrope Readability Scale</span>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
                <div className="text-muted-foreground text-xs font-mono">body. lg (text-base)</div>
                <div className="md:col-span-3 text-base text-foreground leading-relaxed font-medium">
                  A premium unstructured shell jacket engineered for adaptive layers and minimal, sharp aesthetics. Made with weather-resistant finishes.
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-t border-border/40 pt-4">
                <div className="text-muted-foreground text-xs font-mono">body. sm (text-sm)</div>
                <div className="md:col-span-3 text-sm text-muted-foreground leading-relaxed font-medium">
                  A premium unstructured shell jacket engineered for adaptive layers and minimal, sharp aesthetics. Made with weather-resistant finishes.
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-t border-border/40 pt-4">
                <div className="text-muted-foreground text-xs font-mono">detail. xs (text-xs)</div>
                <div className="md:col-span-3 text-xs text-muted-foreground/80 leading-relaxed font-semibold">
                  SHIPPING DETAILS: COMPLIMENTARY 2-DAY DELIVERY OVER $150. HASSLE-FREE RETURNS INCLUDED.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Reusable Button variants */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <MousePointer className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">03. Buttons & Action Elements</h2>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm max-w-xl font-medium">
              A comprehensive selection of interactive button presets featuring dynamic scaling, custom text contrast, and tactile transitions.
            </p>
            <FormSwitch
              checked={buttonsLoading}
              onChange={setButtonsLoading}
              label="Simulate Loading State"
              className="self-start sm:self-auto border border-border/70 rounded-full px-4 py-2 bg-card/40 backdrop-blur"
            />
          </div>

          <div className="rounded-3xl border border-border/60 bg-card/45 p-6 sm:p-8 space-y-8 backdrop-blur-xl">
            {/* Variants Grid */}
            <div className="space-y-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Button Variants</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex flex-col gap-2 items-center">
                  <Button variant="default" disabled={buttonsLoading} className="min-w-32">
                    {buttonsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Default (Primary)
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">variant=&quot;default&quot;</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button variant="secondary" disabled={buttonsLoading} className="min-w-32">
                    {buttonsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Secondary
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">variant=&quot;secondary&quot;</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button variant="outline" disabled={buttonsLoading} className="min-w-32">
                    {buttonsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Outline
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">variant=&quot;outline&quot;</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button variant="accent" disabled={buttonsLoading} className="min-w-32">
                    {buttonsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Luxury Accent
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">variant=&quot;accent&quot;</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button variant="ghost" disabled={buttonsLoading} className="min-w-32">
                    {buttonsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Ghost
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">variant=&quot;ghost&quot;</span>
                </div>
              </div>
            </div>

            {/* Sizes Showcase */}
            <div className="space-y-6 pt-6 border-t border-border/40">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Sizes & Shapes</h3>
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex flex-col gap-2 items-center">
                  <Button size="lg" variant="default">
                    Large Action <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">size=&quot;lg&quot; (48px)</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button size="md" variant="default">
                    Medium Button
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">size=&quot;md&quot; (44px)</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button size="sm" variant="default">
                    Small Compact
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">size=&quot;sm&quot; (36px)</span>
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <Button size="icon" variant="outline" aria-label="Settings icon button">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">size=&quot;icon&quot; (40px)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Global Toasts, Modals & Drawer Overlays */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <Bell className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">04. Global Notifications & Interactive Overlays</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            Rich modal system, sliding sidebar drawers, and custom toast notification queues to confirm system actions instantly. Fully backed by tactile spring motion constraints.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Toast Alerts */}
            <Card className="border-border/70 bg-card/40 backdrop-blur-md flex flex-col justify-between">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                  <Bell className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Zustand Toaster</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                    Queue rich notification items instantly. Stacks up sequentially, handles automated dismiss timers, and uses framer-motion exit animations.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-500 text-xs"
                    onClick={() => toast.success('Payment Received', 'Invoice #INV-9201 is completed.')}
                  >
                    Success
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 text-xs"
                    onClick={() => toast.error('Connection Lost', 'Could not sync database contents.')}
                  >
                    Error
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-sky-500/20 bg-sky-500/5 hover:bg-sky-500/10 text-sky-500 text-xs"
                    onClick={() => toast.info('System Update', 'New dark filters applied to products.')}
                  >
                    Info
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 text-amber-500 text-xs"
                    onClick={() => toast.warning('Low Inventory', 'Nova Carry Bag only 2 left in stock.')}
                  >
                    Warning
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Column 2: Spring Modal */}
            <Card className="border-border/70 bg-card/40 backdrop-blur-md flex flex-col justify-between">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Tactile Modal</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                    A beautiful scale-up dialog container with elegant glass blurs, strict page body scroll locks, and cross-platform padding rules.
                  </p>
                </div>
                <div className="pt-4">
                  <Button variant="default" className="w-full" onClick={() => setIsModalOpen(true)}>
                    <Eye className="mr-2 h-4 w-4" /> Open Dialog
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Column 3: Slide Drawer */}
            <Card className="border-border/70 bg-card/40 backdrop-blur-md flex flex-col justify-between">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Slide Drawer</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                    Smooth right/left side slide-out pane. Designed for cart list reviews, customer options, and responsive drawer toggles.
                  </p>
                </div>
                <div className="pt-4">
                  <Button variant="secondary" className="w-full" onClick={() => setIsDrawerOpen(true)}>
                    <Sliders className="mr-2 h-4 w-4" /> Slide Drawer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dialog Container */}
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Premium Checkout Summary"
            description="Complete the transaction using our encrypted Stripe payment gateway."
          >
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-muted/20 p-4 space-y-3">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span>Product Total</span>
                  <span>$189.00</span>
                </div>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>Shipping Mode (Express)</span>
                  <span className="text-sky-500 font-semibold">FREE</span>
                </div>
                <div className="border-t border-border/40 pt-3 flex justify-between items-center text-base font-bold">
                  <span>Due Today</span>
                  <span>$189.00</span>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={() => {
                    setIsModalOpen(false);
                    toast.success('Mock Order Placed', 'Confetti triggered on customer dashboard!');
                  }}
                >
                  <Lock className="mr-2 h-4 w-4" /> Encrypt & Pay
                </Button>
              </div>
            </div>
          </Modal>

          {/* Drawer Sidebar Container */}
          <Drawer
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            title="Shopping Cart"
            description="Manage items currently saved for checkout."
          >
            <div className="flex flex-col h-full justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4 border-b border-border/40 pb-4">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-sky-500 shrink-0" />
                  <div className="flex-1 space-y-1">
                    <h4 className="text-sm font-semibold">Apex Runner Pro</h4>
                    <p className="text-xs text-muted-foreground">Size: US 10.5 | Color: Navy</p>
                    <div className="text-sm font-bold">$189.00</div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-rose-500 hover:bg-rose-500/10">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4 border-t border-border/40 pt-6">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Complimentary Shipping</span>
                  <span className="text-foreground font-semibold">Enabled</span>
                </div>
                <div className="flex justify-between text-base font-bold">
                  <span>Estimated Total</span>
                  <span>$189.00</span>
                </div>
                <Button variant="default" className="w-full mt-2" onClick={() => setIsDrawerOpen(false)}>
                  Go to Checkout
                </Button>
              </div>
            </div>
          </Drawer>
        </section>

        {/* 5. Elegant Form components and Billing Playground */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <Sliders className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">05. Premium Form Components & Playground</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            Interact with our input libraries below. Check validation thresholds, test custom checkboxes/switch animations, and evaluate layout grouping controls.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Form Fields controls specs list */}
            <div className="lg:col-span-2 rounded-3xl border border-border/60 bg-card/45 p-6 sm:p-8 space-y-6 backdrop-blur-xl">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Live Sandbox Form</h3>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <FormField
                    label="Full Name"
                    required
                    error={formErrors.fullName}
                    description="Enter your exact legal billing name."
                  >
                    <FormInput
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="e.g., Alexander Mercer"
                      startIcon={<User className="h-4 w-4" />}
                      error={!!formErrors.fullName}
                    />
                  </FormField>

                  {/* Email address */}
                  <FormField
                    label="Email Address"
                    required
                    error={formErrors.email}
                    description="Order confirmations will be sent here."
                  >
                    <FormInput
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="alex@example.com"
                      startIcon={<Mail className="h-4 w-4" />}
                      error={!!formErrors.email}
                    />
                  </FormField>
                </div>

                {/* Custom Select dropdown (animated) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    label="Shipping Rate Option"
                    description="Choose your preferred transit window."
                  >
                    <FormSelect
                      options={[
                        { value: 'standard', label: 'Standard Delivery (Free, 5-7 days)' },
                        { value: 'express', label: 'Express Shipping ($15.00, 2-3 days)' },
                        { value: 'overnight', label: 'Overnight Courier ($35.00, Next day)' }
                      ]}
                      value={shippingMethod}
                      onChange={setShippingMethod}
                    />
                  </FormField>

                  {/* Switch toggle control */}
                  <div className="flex flex-col justify-end pb-3">
                    <FormField
                      label="Billing Preference"
                      description="Check if billing matched delivery coordinates."
                    >
                      <FormSwitch
                        checked={billingSameAsShipping}
                        onChange={setBillingSameAsShipping}
                        label="Same as delivery details"
                        className="mt-2"
                      />
                    </FormField>
                  </div>
                </div>

                {/* Additional instructions Textarea */}
                <FormField
                  label="Special Dispatch Notes (Optional)"
                  description="Specify gating codes, door details, or courier alerts."
                >
                  <FormTextarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="e.g., Code *4829, drop pack at front glass foyer..."
                    className="h-24"
                  />
                </FormField>

                {/* Checkbox item */}
                <FormField>
                  <FormCheckbox
                    checked={marketingOptIn}
                    onChange={setMarketingOptIn}
                    label="Sign me up for custom luxury product alerts and minimal catalog news."
                  />
                </FormField>

                <div className="pt-2">
                  <Button type="submit" variant="default" className="w-full md:w-auto px-8">
                    Submit Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>

            {/* Live Interactive State Display */}
            <div className="space-y-6">
              <Card className="border-border/60 bg-card/65 backdrop-blur-xl p-6 rounded-3xl space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Form Output Inspector</h3>
                
                <div className="space-y-3 font-mono text-xs text-muted-foreground">
                  <div className="border-b border-border/40 pb-2 flex justify-between">
                    <span className="font-semibold text-foreground">fullName:</span>
                    <span className="text-sky-500 font-medium select-all">&quot;{formData.fullName || '(empty)'}&quot;</span>
                  </div>
                  <div className="border-b border-border/40 pb-2 flex justify-between">
                    <span className="font-semibold text-foreground">email:</span>
                    <span className="text-sky-500 font-medium select-all">&quot;{formData.email || '(empty)'}&quot;</span>
                  </div>
                  <div className="border-b border-border/40 pb-2 flex justify-between">
                    <span className="font-semibold text-foreground">shippingMethod:</span>
                    <span className="text-sky-500 font-medium">&quot;{shippingMethod}&quot;</span>
                  </div>
                  <div className="border-b border-border/40 pb-2 flex justify-between">
                    <span className="font-semibold text-foreground">billingSameAsShipping:</span>
                    <span className={billingSameAsShipping ? 'text-emerald-500' : 'text-rose-500'}>
                      {billingSameAsShipping ? 'true' : 'false'}
                    </span>
                  </div>
                  <div className="border-b border-border/40 pb-2 flex justify-between">
                    <span className="font-semibold text-foreground">notesLength:</span>
                    <span className="text-sky-500 font-medium">{formData.notes.length} characters</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">newsletterOptIn:</span>
                    <span className={marketingOptIn ? 'text-emerald-500' : 'text-rose-500'}>
                      {marketingOptIn ? 'true' : 'false'}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Theme guideline alert */}
              <div className="rounded-3xl border border-sky-500/20 bg-sky-500/5 p-6 space-y-3">
                <h4 className="font-semibold text-sky-500 flex items-center gap-2 text-sm">
                  <Info className="h-4 w-4" /> UI/UX Form Principles
                </h4>
                <ul className="text-xs text-muted-foreground/80 space-y-2 list-disc list-inside leading-relaxed font-medium">
                  <li>Form borders expand dynamically (`duration-300`) upon user cursor focus.</li>
                  <li>Form backgrounds become slightly more opaque (`bg-background/80`) to emphasize input attention.</li>
                  <li>Custom select option layers contain drop-shadow filters (`shadow-glow`) to visually elevate dropdown components.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Product cards showcase */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <ShoppingBag className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">06. Premium Product Card Layouts</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            Visual presentation cards styled with unique linear color-drapes dynamically computed from categorical database seeds.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">Active State - Best Seller</span>
              <ProductCard product={demoProduct} />
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">Active State - Standard catalog</span>
              <ProductCard product={secondaryProduct} />
            </div>
          </div>
        </section>

        {/* 7. Loading states & Skeletons */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <Loader2 className="h-5 w-5 text-sky-500" />
            <h2 className="text-2xl font-semibold tracking-tight">07. Skeleton Loaders & Loading Mockups</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl font-medium">
            Ultra-smooth linear animation shimmers designed to decrease perceived latency. Perfect for asynchronous data fetches and server component hydration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card Skeleton Mockup */}
            <div className="space-y-4 rounded-3xl border border-border/60 bg-card/45 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3 border-b border-border/40">
                <span className="text-xs font-semibold text-muted-foreground">Product Card Hydration</span>
                <Badge className="animate-pulse">Loading...</Badge>
              </div>

              {/* Shimmer Image */}
              <div className="h-56 w-full rounded-2xl bg-muted/60 relative overflow-hidden">
                <div className="absolute inset-0 bg-[length:200%_100%] bg-gradient-to-r from-transparent via-background/10 to-transparent -translate-x-full animate-shimmer" />
              </div>

              {/* Shimmer Texts */}
              <div className="space-y-3">
                <div className="h-4 w-1/3 rounded-md bg-muted/80" />
                <div className="h-6 w-2/3 rounded-md bg-muted/80" />
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-md bg-muted/50" />
                  <div className="h-3 w-5/6 rounded-md bg-muted/50" />
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-border/40">
                <div className="h-6 w-20 rounded-md bg-muted/80" />
                <div className="h-9 w-24 rounded-full bg-muted/80" />
              </div>
            </div>

            {/* List details items skeleton */}
            <div className="space-y-6 rounded-3xl border border-border/60 bg-card/45 p-6 backdrop-blur-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-border/40 mb-6">
                  <span className="text-xs font-semibold text-muted-foreground">Profile Settings Loader</span>
                  <Badge className="animate-pulse">Syncing...</Badge>
                </div>

                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 items-center">
                      <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-3 w-3/4" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border/40 pt-6 flex justify-end gap-3">
                <Skeleton className="h-10 w-24 rounded-full" />
                <Skeleton className="h-10 w-32 rounded-full" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
