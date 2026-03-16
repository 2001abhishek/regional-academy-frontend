# Quick Start Guide - Mobile PWA

Get the Regional Academy mobile app running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- pnpm or npm
- Git

## Installation (5 minutes)

### 1. Install Dependencies
```bash
cd regional-academy-frontend
pnpm install
# or
npm install
```

### 2. Start Development Server
```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Test on Mobile
```bash
# Get your machine IP
ipconfig getifaddr en0  # Mac
ipconfig              # Windows (look for IPv4 Address)

# Open on mobile phone
http://YOUR_IP:3000
```

## First Changes

### Update App Name
Edit `public/manifest.json`:
```json
{
  "name": "Your App Name",
  "short_name": "Short Name"
}
```

### Change Theme Colors
Edit `public/manifest.json`:
```json
{
  "theme_color": "#FF6B35",
  "background_color": "#004E89"
}
```

Also update `app/layout.tsx`:
```typescript
other: {
  'theme-color': '#FF6B35',
}
```

### Add App Icons
1. Generate icons:
   - Visit [PWA Asset Generator](https://www.pwabuilder.com)
   - Upload 512x512 logo
   - Download all icons
   
2. Place in `public/logos/`

3. Update `public/manifest.json` icon paths

## Testing Locally

### Check Service Worker
1. Open DevTools (F12)
2. Go to Application tab
3. Click Service Workers
4. Should show as "active and running"

### Test Offline
1. Open DevTools
2. Go to Network tab
3. Check "Offline" checkbox
4. Refresh page - should load from cache

### Lighthouse Audit
1. Open DevTools
2. Go to Lighthouse tab
3. Select "PWA"
4. Click "Analyze page load"
5. Should score 90+

## Build for Production

### Build
```bash
pnpm build
# or
npm run build
```

### Test Production Build Locally
```bash
pnpm start
# or
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy in 1 Click

### To Vercel
```bash
pnpm install -g vercel
vercel
```

Done! Your app is live!

## Common Tasks

### Add a New Page
```bash
mkdir -p app/new-page
touch app/new-page/page.tsx
```

```typescript
// app/new-page/page.tsx
export default function Page() {
  return <div>Hello</div>
}
```

### Use Custom Hook (PWA Status)
```typescript
'use client'
import { usePWA } from '@/hooks/use-pwa'

export default function Component() {
  const { isOnline, isInstalled } = usePWA()
  return <div>{isOnline ? 'Online' : 'Offline'}</div>
}
```

### Show Install Prompt
```typescript
'use client'
import InstallPrompt from '@/components/pwa/install-prompt'

export default function Page() {
  return (
    <div>
      <h1>Download Our App</h1>
      <InstallPrompt />
    </div>
  )
}
```

## Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# PWA Commands
pnpm mobile:dev       # Mobile development mode
pnpm mobile:build     # Mobile production build
pnpm mobile:start     # Mobile production server
```

## File Locations

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Main layout, PWA meta tags |
| `public/manifest.json` | App manifest |
| `next.config.mjs` | PWA configuration |
| `components/pwa/*` | PWA components |
| `hooks/use-pwa.ts` | PWA hook |
| `lib/pwa-init.ts` | PWA initialization |

## Troubleshooting

### Service Worker not registering?
```
1. Check that you're on HTTPS (or localhost)
2. Open DevTools → Application → Clear storage
3. Reload page
4. Check console for errors
```

### App not installable?
```
1. Check manifest.json is valid (use JSONLint)
2. Verify icons exist and are correct size
3. Check that app has proper names
4. Ensure HTTPS in production
```

### Offline not working?
```
1. Check Service Worker is registered
2. Verify caching in DevTools
3. Test offline mode in DevTools
4. Clear cache and try again
```

## Next Steps

1. ✅ Complete local setup
2. ✅ Test on mobile device
3. ✅ Create app icons
4. ✅ Customize manifest
5. ✅ Run Lighthouse audit
6. ✅ Deploy to production
7. ✅ Share with users
8. ✅ Monitor analytics

## Resources

- [PWA Setup Guide](./MOBILE_PWA_SETUP.md)
- [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- [Next.js Docs](https://nextjs.org/docs)
- [web.dev PWA](https://web.dev/pwa/)

## Get Help

- Check browser console for errors
- Review Lighthouse audit report
- Test on real device
- Clear cache and rebuild
- Check file paths and imports

---

**You're ready! Start coding. 🚀**
