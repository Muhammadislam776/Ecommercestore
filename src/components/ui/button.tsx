import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { Route } from 'next';
import { cn } from '@/lib/utils';

type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

function buttonStyles(variant: ButtonVariant = 'default', size: ButtonSize = 'md') {
  const base = 'inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  const variants: Record<ButtonVariant, string> = {
    default: 'bg-primary text-primary-foreground shadow-sm hover:scale-[1.01] hover:shadow-glow',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-border bg-transparent hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    accent: 'bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 shadow-lg shadow-sky-500/20 hover:scale-[1.01]'
  };
  const sizes: Record<ButtonSize, string> = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-base',
    icon: 'h-10 w-10'
  };

  return cn(base, variants[variant], sizes[size]);
}

type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, variant = 'default', size = 'md', ...props }: ButtonProps) {
  return <button className={cn(buttonStyles(variant, size), className)} {...props} />;
}

type ButtonLinkProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: Route | string };

export function ButtonLink({ className, variant = 'default', size = 'md', href, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(buttonStyles(variant, size), className)} href={href as Route} {...props}>
      {children}
    </Link>
  );
}