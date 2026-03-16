if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        console.log('Service Worker registered successfully:', registration);
        
        // Check for updates every hour
        setInterval(() => {
          registration.update();
        }, 60 * 60 * 1000);
      })
      .catch((error) => {
        console.log('Service Worker registration failed:', error);
      });

    // Handle service worker updates
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  });

  // Monitor for service worker updates
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: 'SKIP_WAITING',
    });
  }
}

// Handle app installation status
window.addEventListener('appinstalled', () => {
  console.log('Regional Academy app installed successfully');
  // Track installation event
  if (window.gtag) {
    window.gtag('event', 'app_installed');
  }
});

// Handle visibility changes for offline detection
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('App backgrounded');
  } else {
    console.log('App foreground - checking for updates');
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'CHECK_UPDATES',
      });
    }
  }
});

// Detect online/offline status
window.addEventListener('online', () => {
  console.log('App is online');
  document.body.classList.remove('offline');
});

window.addEventListener('offline', () => {
  console.log('App is offline');
  document.body.classList.add('offline');
});
