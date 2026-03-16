import React from 'react';
import { usePWA } from '@/hooks/use-pwa';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isOnline, isInstalled } = usePWA();

  return (
    <div
      className={`
        min-h-screen
        flex flex-col
        safe-area
        ${!isOnline ? 'offline' : 'online'}
        ${isInstalled ? 'installed-mode' : ''}
      `}
    >
      {/* Offline Indicator */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 bg-red-500 text-white px-4 py-2 text-center text-sm z-50">
          ⚠️ You are offline. Some features may be limited.
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${!isOnline ? 'pt-10' : ''}`}>
        {children}
      </main>

      {/* Safe Area Padding for notched devices */}
      <style jsx>{`
        .safe-area {
          padding-left: max(16px, env(safe-area-inset-left));
          padding-right: max(16px, env(safe-area-inset-right));
          padding-bottom: max(16px, env(safe-area-inset-bottom));
        }

        /* iOS safe area for status bar */
        @supports (padding: max(0px)) {
          .safe-area {
            padding-top: max(16px, env(safe-area-inset-top));
          }
        }

        /* Prevent zoom on input focus for iOS */
        input,
        select,
        textarea {
          font-size: 16px;
        }

        /* Prevent highlight on tap */
        -webkit-tap-highlight-color: transparent;

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Better touch targets */
        button,
        a,
        input[type='checkbox'],
        input[type='radio'] {
          min-height: 44px;
          min-width: 44px;
        }
      `}</style>
    </div>
  );
}
