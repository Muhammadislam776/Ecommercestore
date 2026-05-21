import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { checkoutSteps } from '@/lib/checkout';

type CheckoutStepperProps = {
  currentStep?: number;
};

export function CheckoutStepper({ currentStep = 1 }: CheckoutStepperProps) {
  const progress = ((currentStep - 1) / (checkoutSteps.length - 1)) * 100;

  return (
    <div className="space-y-4 rounded-3xl border border-border/70 bg-card/70 p-4 backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">Checkout progress</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Step {currentStep} of {checkoutSteps.length}
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground">Fast, secure, and responsive</div>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 180, damping: 28 }}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        {checkoutSteps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isComplete = stepNumber < currentStep;

          return (
            <div
              key={step.id}
              className={cn('rounded-2xl border p-4 transition-all', isActive ? 'border-sky-500/40 bg-sky-500/10' : 'border-border/60 bg-background/50')}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">0{stepNumber}</p>
                <div
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full border text-sm font-semibold',
                    isComplete ? 'border-emerald-500 bg-emerald-500 text-white' : isActive ? 'border-sky-500 bg-sky-500/20 text-sky-500' : 'border-border text-muted-foreground'
                  )}
                >
                  {isComplete ? <Check className="h-4 w-4" /> : stepNumber}
                </div>
              </div>
              <h3 className={cn('mt-3 text-sm font-semibold', isActive && 'text-sky-500')}>{step.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{step.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
