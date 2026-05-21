import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { AuthShell } from '@/components/layout/auth-shell';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <AuthShell>{children}</AuthShell>
    </Suspense>
  );
}