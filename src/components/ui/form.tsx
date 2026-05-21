'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

// ==========================================
// 1. FORM FIELD WRAPPERS & LAYOUTS
// ==========================================

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
}

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  ({ className, label, description, error, required, children, ...props }, ref) => {
    const id = useId();

    return (
      <div ref={ref} className={cn('space-y-2', className)} {...props}>
        {label && (
          <FormLabel htmlFor={id} required={required}>
            {label}
          </FormLabel>
        )}
        <div className="relative">
          {/* Inject id into children if they support it, otherwise render normally */}
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(child as React.ReactElement<{ id?: string }>, { id });
            }
            return child;
          })}
        </div>
        {description && <FormDescription>{description}</FormDescription>}
        <AnimatePresence mode="wait">
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="text-xs font-medium text-rose-500"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
FormField.displayName = 'FormField';

// ==========================================
// 2. FORM LABEL
// ==========================================

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, required, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'text-xs font-semibold tracking-wider uppercase text-muted-foreground transition-colors peer-disabled:cursor-not-allowed peer-disabled:opacity-70 select-none block',
          className
        )}
        {...props}
      >
        {children}
        {required && <span className="text-rose-500 ml-1 font-sans">*</span>}
      </label>
    );
  }
);
FormLabel.displayName = 'FormLabel';

// ==========================================
// 3. FORM DESCRIPTION
// ==========================================

export const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn('text-xs text-muted-foreground/80 leading-relaxed select-none', className)}
      {...props}
    />
  );
});
FormDescription.displayName = 'FormDescription';

// ==========================================
// 4. PREMIUM INPUT (Enhanced)
// ==========================================

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const FormInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error, startIcon, endIcon, ...props }, ref) => {
    return (
      <div className="relative group/input flex items-center">
        {startIcon && (
          <div className="absolute left-4 text-muted-foreground group-focus-within/input:text-foreground transition-colors duration-200 pointer-events-none">
            {startIcon}
          </div>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            'flex h-12 w-full rounded-2xl border bg-background/55 backdrop-blur-md px-4 text-sm font-medium transition-all duration-300 outline-none select-text',
            'placeholder:text-muted-foreground/60',
            'border-border/80 hover:border-muted-foreground/30 focus:border-foreground',
            'focus:bg-background/80 focus:shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_10px_30px_-10px_rgba(0,0,0,0.1)]',
            'dark:focus:shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_10px_35px_-10px_rgba(0,0,0,0.3)]',
            startIcon && 'pl-11',
            endIcon && 'pr-11',
            error && 'border-rose-500/80 hover:border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/10',
            className
          )}
          {...props}
        />
        {endIcon && (
          <div className="absolute right-4 text-muted-foreground group-focus-within/input:text-foreground transition-colors duration-200 pointer-events-none">
            {endIcon}
          </div>
        )}
      </div>
    );
  }
);
FormInput.displayName = 'FormInput';

// ==========================================
// 5. PREMIUM TEXTAREA
// ==========================================

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[100px] w-full rounded-2xl border bg-background/55 backdrop-blur-md px-4 py-3 text-sm font-medium transition-all duration-300 outline-none select-text',
          'placeholder:text-muted-foreground/60 resize-y',
          'border-border/80 hover:border-muted-foreground/30 focus:border-foreground',
          'focus:bg-background/80 focus:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)]',
          'dark:focus:shadow-[0_10px_35px_-10px_rgba(0,0,0,0.3)]',
          error && 'border-rose-500/80 hover:border-rose-500/80 focus:border-rose-500',
          className
        )}
        {...props}
      />
    );
  }
);
FormTextarea.displayName = 'FormTextarea';

// ==========================================
// 6. PREMIUM CUSTOM SELECT (Framer Motion)
// ==========================================

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  error?: boolean;
  id?: string;
}

export const FormSelect: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  className,
  error,
  id
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={cn('relative w-full', className)} id={id}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-2xl border bg-background/55 backdrop-blur-md px-4 text-sm font-medium transition-all duration-300 outline-none select-none',
          'border-border/80 hover:border-muted-foreground/30 focus:border-foreground',
          'text-left',
          !selectedOption && 'text-muted-foreground/60',
          error && 'border-rose-500/80 hover:border-rose-500/80',
          isOpen && 'border-foreground shadow-glow bg-background/80'
        )}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          className={cn('h-4 w-4 text-muted-foreground transition-transform duration-300', isOpen && 'transform rotate-180 text-foreground')}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute z-40 w-full overflow-hidden rounded-2xl border border-border/80 bg-card/95 p-1.5 shadow-glow backdrop-blur-2xl max-h-60 overflow-y-auto glass"
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all text-left select-none',
                    'hover:bg-muted/40 hover:text-foreground text-muted-foreground',
                    isSelected && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
                  )}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check className="h-4 w-4" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 7. PREMIUM SWITCH (Framer Motion)
// ==========================================

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  label?: string;
  id?: string;
}

export const FormSwitch: React.FC<SwitchProps> = ({ checked, onChange, className, label, id }) => {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer select-none group', className)} id={id}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        {/* Track */}
        <div
          className={cn(
            'w-11 h-6 rounded-full border transition-all duration-300 ease-in-out',
            checked
              ? 'bg-foreground border-foreground dark:bg-primary dark:border-primary'
              : 'bg-muted border-border/80 group-hover:border-muted-foreground/30'
          )}
        />
        {/* Thumb */}
        <motion.div
          animate={{ x: checked ? 22 : 4 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 left-0 w-4 h-4 rounded-full bg-background shadow-sm"
        />
      </div>
      {label && <span className="text-sm font-medium text-foreground">{label}</span>}
    </label>
  );
};

// ==========================================
// 8. PREMIUM CHECKBOX (Framer Motion)
// ==========================================

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  label?: string;
  id?: string;
}

export const FormCheckbox: React.FC<CheckboxProps> = ({ checked, onChange, className, label, id }) => {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer select-none group', className)} id={id}>
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        {/* Checkbox frame */}
        <div
          className={cn(
            'w-5 h-5 rounded-lg border flex items-center justify-center transition-all duration-300',
            checked
              ? 'bg-foreground border-foreground text-background dark:bg-primary dark:border-primary'
              : 'border-border/80 bg-background/50 group-hover:border-muted-foreground/30'
          )}
        >
          <AnimatePresence>
            {checked && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                <Check className="h-3 w-3 stroke-[3]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {label && <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{label}</span>}
    </label>
  );
};
