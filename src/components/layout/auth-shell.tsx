import type { ReactNode } from 'react';
import { AuthPanelLeft } from '@/components/auth/auth-panel-left';

type AuthShellProps = {
  children: ReactNode;
  panelHeading?: string;
  panelSubheading?: string;
};

export function AuthShell({ children, panelHeading, panelSubheading }: AuthShellProps) {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left — Brand panel (desktop only) */}
      <div className="w-[45%] shrink-0 xl:w-[42%]">
        <AuthPanelLeft heading={panelHeading} subheading={panelSubheading} />
      </div>

      {/* Right — Form panel */}
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#0a0a12] px-6 py-12 sm:px-10">
        {/* Subtle ambient glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124, 58, 237, 0.12) 0%, transparent 70%)'
          }}
        />

        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-md">{children}</div>

        {/* Footer */}
        <p className="absolute bottom-6 text-center text-xs text-white/20">
          © {new Date().getFullYear()} LuxeStore. All rights reserved.
        </p>
      </div>
    </div>
  );
}