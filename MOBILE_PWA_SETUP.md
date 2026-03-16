# Regional Academy - Mobile & PWA Setup Guide

## Overview

This is a Progressive Web App (PWA) version of Regional Academy that works seamlessly on mobile devices while being fully responsive on desktop. The app can be installed as a native-like application on both Android and iOS devices.

## Features

✅ **Progressive Web App (PWA)**
- Installable as a native app on home screen
- Works offline with service worker caching
- Fast loading with intelligent caching strategies
- Push notifications support (when configured)
- Full-screen immersive experience

✅ **Mobile Optimized**
- Responsive design optimized for all screen sizes
- Touch-friendly interface
- Mobile-first approach
- Dark mode support

✅ **Performance**
- Fast page loads with service worker caching
- Optimized images and assets
- Code splitting and lazy loading
- Minification and compression

✅ **SEO & Discoverability**
- Manifest file for app stores
- Open Graph meta tags for social sharing
- Mobile viewport optimization
- Sitemap and robots.txt

## Installation

### Prerequisites

- Node.js 18+ and npm/pnpm
- Modern browser (Chrome 51+, Firefox 55+, Safari 11.1+, Edge 15+)

### Setup

1. **Install dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Add PWA package:**
   ```bash
   pnpm add next-pwa
   # or
   npm install next-pwa
   ```

3. **Run development server:**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Build for production:**
   ```bash
   pnpm build
   # or
   npm run build
   ```

## File Structure

```
public/
├── manifest.json          # PWA manifest
├── browserconfig.xml      # Windows app config
└── logos/
    ├── icon-192.png      # App icon (192x192)
    ├── icon-512.png      # App icon (512x512)
    └── ...other icons

app/
├── layout.tsx            # Root layout with PWA meta tags
└── ...other pages

components/
├── pwa/
│   └── install-prompt.tsx # PWA install prompt component
└── ...other components

lib/
└── pwa-init.ts           # PWA initialization script
```

## How to Install on Mobile

### Android

1. Open the app in Chrome or another supported browser
2. You'll see a prompt to "Install app" - tap it
3. Or manually:
   - Tap the three dots menu (⋮)
   - Tap "Install app" or "Add to Home screen"
   - Confirm
4. The app will appear on your home screen as an icon

### iOS (iPhone/iPad)

1. Open the app in Safari
2. Tap the Share button at the bottom
3. Scroll and tap "Add to Home Screen"
4. Choose a name (default is "Regional Academy")
5. Tap "Add"
6. The app will appear on your home screen

### Windows/Desktop

1. The app can be installed as Windows app:
   - Microsoft Edge: Click the install icon in the address bar
   - Chrome: Click the install prompt
2. Or visit the app in your browser and add a shortcut

## Configuration

### Manifest.json

The `public/manifest.json` file contains:
- App name and short name
- App description
- Start URL and scope
- Display mode (standalone - fullscreen)
- Icons and screenshots
- Theme colors
- App shortcuts

**Customize for your needs:**
```json
{
  "name": "Regional Academy",
  "short_name": "RegAcademy",
  "description": "Your gateway to world-class education",
  "theme_color": "#1f2937",
  "background_color": "#ffffff"
}
```

### Service Worker Caching

The `next.config.mjs` includes intelligent caching strategies:

- **CacheFirst**: Fonts, stylesheets (cached for 365 days)
- **StaleWhileRevalidate**: Images (cached for 30 days)
- **NetworkFirst**: API calls (15 sec timeout, cached for 30 days)

## PWA Meta Tags

The following meta tags are automatically added via `app/layout.tsx`:

```html
<meta name="manifest" content="/manifest.json">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1f2937">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
```

## Creating App Icons

You need to create icons in various sizes:

- **192x192** - Android home screen
- **512x512** - Android splash screen and app installation
- **180x180** - Apple touch icon (iOS)
- **Maskable variants** - For modern Android devices

**Use tools like:**
- [PWA Asset Generator](https://www.pwabuilder.com)
- [Real Favicon Generator](https://realfavicongenerator.net)
- [Image conversion tools](https://convertio.co)

Place icons in `public/logos/` and update `public/manifest.json` accordingly.

## Mobile Optimizations

### Tailwind Responsive Classes

The app uses Tailwind breakpoints:
```typescript
// Mobile first approach
<div className="text-sm md:text-base lg:text-lg">
  // Small on mobile, medium on tablet, large on desktop
</div>
```

### Touch-Friendly UI

- Button sizes: minimum 44x44px
- Link sizes: minimum 44x44px
- Proper spacing for touch interactions
- No hover-only interactions

### Safe Area Support

For notched devices (iPhone X+):
```html
<meta name="viewport" viewport-fit="cover">
```

Safe area padding:
```css
.safe-area {
  padding-left: max(16px, env(safe-area-inset-left));
  padding-right: max(16px, env(safe-area-inset-right));
  padding-bottom: max(16px, env(safe-area-inset-bottom));
}
```

## Development

### Testing PWA Locally

1. **Build the app:**
   ```bash
   pnpm build
   ```

2. **Start production server:**
   ```bash
   pnpm start
   ```

3. **Test in DevTools:**
   - Chrome: DevTools → Application → Service Workers
   - Check caching, storage, manifest
   - Test offline mode

### Lighthouse Audit

Test PWA readiness:
1. Chrome DevTools → Lighthouse
2. Select categories: Performance, Accessibility, Best Practices, PWA
3. Run audit
4. Fix any issues

### Testing on Real Devices

1. **Find your local IP:**
   ```bash
   ipconfig getifaddr en0  # Mac
   ipconfig               # Windows
   inet addr              # Linux
   ```

2. **Access from mobile:**
   - Go to `http://YOUR_IP:3000` on mobile device
   - Must be HTTPS for production
   - Use ngrok for HTTPS tunneling: `ngrok http 3000`

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys on push
# Your PWA is live!
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t regional-academy .
docker run -p 3000:3000 regional-academy
```

### Other Platforms

- **Netlify**: Push to GitHub, auto-deploys
- **AWS Amplify**: Connect GitHub repo
- **Google Cloud Run**: Containerize and deploy
- **Azure Static Web Apps**: Azure DevOps integration

## Performance Tips

1. **Image Optimization**
   - Use Next.js Image component
   - Implement lazy loading
   - Use WebP format with fallbacks

2. **Code Splitting**
   - Dynamic imports for large components
   - Route-based code splitting (Next.js automatic)

3. **Lazy Route Loading**
   ```typescript
   const Component = dynamic(() => import('./Component'), {
     loading: () => <Skeleton />,
   })
   ```

4. **Service Worker Updates**
   - Users get notified of updates
   - Choose to update or skip

## Troubleshooting

### Service Worker Not Registering

- Ensure app is on HTTPS (or localhost)
- Check browser console for errors
- Clear cache: DevTools → Application → Clear storage

### App Not Installable

- Manifest.json must be valid
- Icons must be correct sizes (192x192, 512x512)
- HTTPS required (except localhost)
- Must have app name and icons in manifest

### Offline Not Working

- Service worker must be registered
- Check cached routes in DevTools
- Ensure network strategy in next-pwa config

### Push Notifications Not Working

- Require user permission
- HTTPS required
- Service worker must be registered
- Backend API needed for sending

## Next Steps

1. **Create App Icons**
   - Generate icons using PWA Asset Generator
   - Place in `public/logos/`
   - Update manifest.json

2. **Customize Colors**
   - Update theme-color in manifest
   - Update tailwind theme colors
   - Update CSS variables

3. **Add Push Notifications**
   - Implement Web Push API
   - Backend service for sending notifications
   - User permission handling

4. **Analytics**
   - Already integrated with Vercel Analytics
   - Add custom tracking events
   - Monitor PWA installation rates

5. **Testing**
   - Run Lighthouse audits
   - Test on real mobile devices
   - Check performance metrics
   - Verify offline functionality

## Resources

- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [web.dev PWA Learning](https://web.dev/pwa/)
- [PWA Checklist](https://www.pwabuilder.com/)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)

## Support

For issues or questions:
- Check console for error messages
- Review Lighthouse audit results
- Test in multiple browsers
- Clear cache and rebuild
- Check manifest.json validity

---

**Happy coding! 🚀**
