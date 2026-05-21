import { ButtonLink } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-500">404</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="max-w-lg text-muted-foreground">The route you requested does not exist or has been moved.</p>
      <ButtonLink href="/">Return home</ButtonLink>
    </div>
  );
}