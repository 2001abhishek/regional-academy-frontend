# Regional Academy - Complete Mobile & Web Development Guide

## 🎯 Project Overview

This is a complete solution for Regional Academy with:
- **Web App**: Next.js 16 with React, Tailwind CSS, and PWA
- **Mobile App**: React Native with Expo (iOS & Android)
- **Shared Code**: Common types, utilities, and services

## 📋 System Requirements

### Required
- **Node.js**: 18+ ([Download](https://nodejs.org/))
- **pnpm**: 8+ or npm (comes with Node.js)
- **Git**: For version control

### For Mobile Development
- **Expo CLI**: `npm install -g expo-cli`
- **iOS**: macOS + Xcode 14+ (Apple devices) or use EAS Build (cloud)
- **Android**: Android Studio + SDK 33+ or use EAS Build (cloud)

### For Testing
- **iOS Simulator**: Built into Xcode (macOS only)
- **Android Emulator**: Android Studio
- **Physical Devices**: iOS or Android phones

## 🚀 Quick Start

### 1. Clone & Setup

```bash
# Navigate to project
cd regional-academy-frontend

# Install dependencies
pnpm install
```

### 2. Run Web App (Next.js)

```bash
# Start web development server
pnpm web:dev

# Opens at http://localhost:3000
```

### 3. Run Mobile App (React Native)

```bash
# Navigate to mobile app directory
cd mobile

# Install dependencies
pnpm install

# Start Expo development server
pnpm start

# Press 'i' for iOS or 'a' for Android
# Or scan QR code with Expo Go app on physical device
```

## 📱 Mobile App Setup (Detailed)

### Quick Start Mobile

```bash
cd mobile
pnpm install
pnpm start
```

Then:
- **iOS Simulator**: Press 'i'
- **Android Emulator**: Press 'a'
- **Physical Device**: Install Expo Go, scan QR code

### Build for App Stores

#### iOS App Store

```bash
# Install EAS CLI
npm install -g eas-cli
eas login

cd mobile
eas build --platform ios
eas submit --platform ios
```

#### Google Play Store

```bash
cd mobile
eas build --platform android --release
# Upload APK/AAB to Google Play Console
```

## 🌐 Web App Setup (Detailed)

### Quick Start Web

```bash
# From root or app depending on structure
pnpm web:dev

# Opens at http://localhost:3001 (or next available port)
```

### Build for Production

```bash
pnpm web:build
pnpm web:start
```

## 🏗️ Project Structure

```
regional-academy-frontend/
├── app/                          # Next.js web app
│   ├── layout.tsx               # Root layout with PWA tags
│   ├── page.tsx                 # Home page
│   ├── courses/                 # Course pages
│   ├── exams/                   # Exam pages
│   └── ...
├── components/                  # React components
│   ├── pwa/                     # PWA components
│   ├── layouts/                 # Layout components
│   └── ...
├── mobile/                      # React Native Expo app
│   ├── src/
│   │   ├── screens/            # App screens
│   │   ├── components/         # Reusable components
│   │   ├── contexts/           # Context providers
│   │   ├── types/              # Types & interfaces
│   │   └── utils/              # Utility functions
│   ├── assets/                 # Images, fonts, icons
│   ├── App.tsx                 # Root component
│   ├── app.json                # Expo config
│   ├── package.json            # Mobile dependencies
│   └── README.md               # Mobile development guide
├── public/                      # Static assets
│   ├── manifest.json           # PWA manifest
│   └── ...
├── next.config.mjs             # Next.js config (with PWA)
├── package.json                # Web dependencies
├── pnpm-workspace.yaml         # Monorepo config
└── MOBILE_DEVELOPMENT.md       # This file
```

## 🎨 Platforms Overview

### Web App (Next.js)
- **URL**: http://localhost:3001
- **Features**: Full web features, PWA install, responsive
- **Build**: `pnpm web:build`
- **Deploy**: Vercel, Netlify, AWS, Google Cloud, Docker
- **Port**: 3000 or next available

### Mobile App (React Native)
- **iOS**: Native app on iPhone/iPad
- **Android**: Native app on Android phones
- **Build**: EAS Build (recommended) or local build
- **Deploy**: App Store, Google Play Store
- **Testing**: Simulator, Emulator, or Physical Device

## 🔄 Running Both Simultaneously

### Terminal 1 - Web App
```bash
pnpm web:dev
```

### Terminal 2 - Mobile App
```bash
cd mobile
pnpm start
```

Now you can:
- Test web at http://localhost:3001
- Test mobile by scanning QR code or pressing 'i'/'a'

## 📊 Development Workflow

### 1. Start Web Server
```bash
pnpm web:dev
# Wait for server to be ready
```

### 2. Start Mobile Server (New Terminal)
```bash
cd mobile
pnpm start
# Scan QR code or press 'i' for iOS / 'a' for Android
```

### 3. Make Changes
- Edit files in `app/` or `mobile/src/`
- Changes hot-reload automatically on both platforms

### 4. Test on Devices
- **Web**: Visit http://YOUR_IP:3001 on any browser
- **Mobile**: Scan QR code on iOS/Android or use simulator/emulator

## 🧪 Testing Guide

### Web App Testing
```bash
# Manual testing
pnpm web:dev
# Open http://localhost:3001 in browser

# or on mobile
# http://YOUR_IP:3001 (get IP: ipconfig getifaddr en0)

# PWA testing
# DevTools → Application → Service Workers
# Check manifest, offline mode, caching

# Lighthouse audit
# DevTools → Lighthouse → Run audit
```

### Mobile App Testing

#### iOS Simulator
```bash
cd mobile
pnpm ios
```

#### Android Emulator
```bash
cd mobile
pnpm android
```

#### Physical Device
1. Download Expo Go app (App Store or Play Store)
2. Run `pnpm start` in mobile directory
3. Scan QR code with Expo Go

#### Test Checklist
- [ ] All screens load correctly
- [ ] Navigation works (bottom tabs, stack navigation)
- [ ] Forms submit properly
- [ ] Dark mode toggles
- [ ] Images load correctly
- [ ] Touch interactions work
- [ ] No console errors

## 🚢 Deployment

### Web App Deployment

#### Vercel (Easiest)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Other Platforms
- **Netlify**: Connect GitHub repo
- **AWS Amplify**: AWS CLI + GitHub
- **Google Cloud**: gcloud commands + Docker
- **Docker**: Build image and deploy anywhere

### Mobile App Deployment

#### iOS App Store
1. Get Apple Developer Account ($99/year)
2. Build with EAS: `eas build --platform ios`
3. Submit: `eas submit --platform ios`
4. Apple reviews (1-48 hours)

#### Google Play Store
1. Get Google Play Account ($25 one-time)
2. Build with EAS: `eas build --platform android`
3. Upload APK/AAB to Google Play Console
4. Google reviews (usually 2-3 hours)

## 🔧 Common Commands

### Web App
```bash
pnpm web:dev        # Start development
pnpm web:build      # Build for production
pnpm web:start      # Run production server
pnpm lint           # Run ESLint
```

### Mobile App
```bash
cd mobile
pnpm start          # Start development server
pnpm ios            # Run on iOS simulator
pnpm android        # Run on Android emulator
pnpm build:ios      # Build for iOS
pnpm build:android  # Build for Android
pnpm type-check     # Check TypeScript
pnpm lint           # Lint code
```

### Both
```bash
pnpm dev            # Start both web and mobile
pnpm build          # Build both web and mobile
pnpm lint           # Lint both projects
pnpm type-check     # Type check both projects
```

## 📱 Getting an App onto Your Phone

### iOS
1. **Physical Device / Need Mac**:
   - Build with Xcode (Requires Mac)
   - Deploy to App Store
   - Download from App Store

2. **Without Mac (Using EAS)**:
   - Run `eas build --platform ios` (cloud build)
   - Create Apple Developer account
   - Submit to App Store
   - Download from App Store

3. **Quick Testing (Any Device)**:
   - Install Expo Go
   - Scan QR code from `pnpm start`
   - Test app in Expo Go

### Android
1. **Physical Device**:
   - Build APK: `eas build --platform android --preview`
   - Download APK to phone
   - Install from file

2. **From App Store**:
   - Build: `eas build --platform android --release`
   - Upload to Google Play
   - Download from Play Store

3. **Quick Testing (Any Device)**:
   - Install Expo Go
   - Scan QR code from `pnpm start`
   - Test app in Expo Go

## 🐛 Troubleshooting

### Web App
```bash
# Clear cache and rebuild
rm -rf .next node_modules
pnpm install
pnpm web:dev

# Check port conflicts
# On Windows: Get-NetTCPConnection -LocalPort 3000
# On Mac/Linux: lsof -i :3000
```

### Mobile App
```bash
# Clear cache
cd mobile
rm -rf node_modules .expo
pnpm install
pnpm start --clear

# Check Expo version
expo --version

# Reinstall global Expo
npm install -g expo-cli@latest
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000/3001 in use | Use next available port or kill process |
| Expo issues | Clear cache: `rm -rf .expo/` |
| Dependencies issues | Delete `node_modules` & lock file, reinstall |
| iOS build fails | Need macOS + Xcode or use EAS Build |
| Android build fails | Check Android SDK installation |
| Device not appearing | Restart adb, reconnect device |

## 📚 Documentation

- **Web App**: See `MOBILE_PWA_SETUP.md`, `QUICK_START.md`, `DEPLOYMENT_GUIDE.md`
- **Mobile App**: See `mobile/README.md`
- **Web Framework**: [Next.js Docs](https://nextjs.org/docs)
- **Mobile Framework**: [React Native Docs](https://reactnative.dev/)
- **Expo**: [Expo Docs](https://docs.expo.dev/)

## 🎯 Next Steps

1. ✅ **Setup Complete**: You have both web and mobile apps
2. 📱 **Test Mobile**: Run `pnpm start` in mobile, scan QR code
3. 🌐 **Test Web**: Run `pnpm web:dev`, open http://localhost:3001
4. 🎨 **Customize**: Update colors, add your content, customize UI
5. 📸 **Add Icons**: Create app icons (192x192, 512x512 for web; appropriate sizes for mobile)
6. 🚀 **Deploy**: Deploy web to Vercel/Netlify, submit mobile to app stores

## 💡 Pro Tips

1. **Use VS Code Multi-root Workspaces**: Open both web and mobile folders
2. **Keep Terminals Open**: Have both dev servers running in different terminals
3. **Test on Real Devices**: Always test on actual iPhone/Android before publishing
4. **Monitor Performance**: Use DevTools/Profiler to check for bottlenecks
5. **Version Control**: Commit frequently, write clear commit messages

## 🆘 Need Help?

1. Check documentation links above
2. Review error messages in terminal/console
3. Clear caches and reinstall dependencies
4. Google the specific error message
5. Check GitHub issues for similar problems
6. Ask in community forums (Stack Overflow, Reddit, Discord)

---

**You're all set for mobile and web development! 🚀**

Now you can build, test, and deploy both web and mobile apps for Regional Academy!
