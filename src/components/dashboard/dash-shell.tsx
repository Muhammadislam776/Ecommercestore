import type { ReactNode } from 'react';
import { DashSidebar } from '@/components/dashboard/dash-sidebar';
import { DashMobileDrawer } from '@/components/dashboard/dash-mobile-drawer';
import { ThemeToggle } from '@/components/layout/theme-toggle';

type DashShellProps = {
  children: ReactNode;
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
  pageTitle?: string;
};

export function DashShell({ children, userName, userEmail, userImage, pageTitle }: DashShellProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-border/60 bg-card/50 backdrop-blur-sm lg:block xl:w-64">
        <div className="sticky top-0 h-screen overflow-hidden">
          <DashSidebar userName={userName} userEmail={userEmail} userImage={userImage} />
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/90 px-4 backdrop-blur-md sm:px-6">
          {/* Mobile menu */}
          <DashMobileDrawer userName={userName} userEmail={userEmail} userImage={userImage} />

          {/* Page title */}
          {pageTitle && (
            <h1 className="font-display text-base font-semibold tracking-tight text-foreground lg:hidden">
              {pageTitle}
            </h1>
          )}

          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
