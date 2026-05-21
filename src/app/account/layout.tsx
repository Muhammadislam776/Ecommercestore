import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { auth } from '@/auth';
import { DashShell } from '@/components/dashboard/dash-shell';

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect('/sign-in?callbackUrl=/account/dashboard');
  }

  return (
    <Suspense>
      <DashShell
        userName={session.user.name}
        userEmail={session.user.email}
        userImage={session.user.image}
      >
        {children}
      </DashShell>
    </Suspense>
  );
}