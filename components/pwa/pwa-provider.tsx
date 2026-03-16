import React from 'react';

export function PWAProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    // Initialize PWA
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js', { scope: '/' })
          .then((registration) => {
            console.log('Service Worker registered successfully');
            
            // Check for updates every hour
            setInterval(() => {
              registration.update();
            }, 1000 * 60 * 60);
          })
          .catch((error) => {
            console.log('Service Worker registration failed:', error);
          });
      });
    }
  }, []);

  return <>{children}</>;
}
