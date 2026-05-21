'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, LucideIcon, X } from 'lucide-react';
import { useToastStore, type ToastType } from '@/store/toast-store';

const icons: Record<ToastType, LucideIcon> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle
};

const toastColors: Record<ToastType, string> = {
  success: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-500',
  error: 'border-rose-500/20 bg-rose-500/5 text-rose-500',
  info: 'border-sky-500/20 bg-sky-500/5 text-sky-500',
  warning: 'border-amber-500/20 bg-amber-500/5 text-amber-500'
};

export function Toaster() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((item) => {
          const Icon = icons[item.type];

          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 15, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className={`pointer-events-auto relative overflow-hidden rounded-2xl border p-4 shadow-glow backdrop-blur-xl flex items-start gap-3.5 glass ${toastColors[item.type]}`}
            >
              <div className="shrink-0 mt-0.5">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-semibold tracking-tight text-foreground">{item.message}</h4>
                {item.description ? (
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                ) : null}
              </div>
              <button
                onClick={() => removeToast(item.id)}
                className="shrink-0 text-muted-foreground hover:text-foreground transition-colors p-0.5 hover:bg-muted/10 rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
