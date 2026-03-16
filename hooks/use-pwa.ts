import { useEffect, useState } from 'react';

export interface PWAState {
  isOnline: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInstalled: boolean;
  isInstallPromptAvailable: boolean;
  cacheSize: number;
}

export function usePWA(): PWAState {
  const [state, setState] = useState<PWAState>({
    isOnline: true,
    isIOS: false,
    isAndroid: false,
    isInstalled: false,
    isInstallPromptAvailable: false,
    cacheSize: 0,
  });

  useEffect(() => {
    // Detect device type
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = /android/.test(userAgent);

    // Check if app is already installed
    const isInstalled = 
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    setState((prev) => ({
      ...prev,
      isIOS,
      isAndroid,
      isInstalled,
      isOnline: navigator.onLine,
    }));

    // Listen for online/offline events
    const handleOnline = () => {
      setState((prev) => ({ ...prev, isOnline: true }));
    };

    const handleOffline = () => {
      setState((prev) => ({ ...prev, isOnline: false }));
    };

    const handleInstallPrompt = () => {
      setState((prev) => ({ ...prev, isInstallPromptAvailable: true }));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);

    // Check cache size
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      navigator.storage.estimate().then((estimate) => {
        setState((prev) => ({
          ...prev,
          cacheSize: estimate.usage || 0,
        }));
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
    };
  }, []);

  return state;
}

interface PWAInstallPrompt {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export async function triggerPWAInstall(event: any): Promise<boolean> {
  const installPrompt: PWAInstallPrompt = event;
  
  if (!installPrompt) {
    return false;
  }

  try {
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    return outcome === 'accepted';
  } catch (error) {
    console.error('Error triggering PWA install:', error);
    return false;
  }
}

export async function clearAppCache(): Promise<void> {
  if ('caches' in window) {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames.map((cacheName) => caches.delete(cacheName))
    );
  }

  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(
      registrations.map((registration) => registration.unregister())
    );
  }
}

export async function getAppVersion(): Promise<string> {
  try {
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      return registration.scope;
    }
  } catch (error) {
    console.error('Error getting app version:', error);
  }
  return 'unknown';
}
