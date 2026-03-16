# Regional Academy - Mobile App (iOS & Android)

Professional React Native mobile application for Regional Academy using Expo, supporting both iOS and Android platforms.

## 🎯 Features

✅ **Cross-Platform** - Works on iOS and Android  
✅ **Native Performance** - Built with React Native  
✅ **Beautiful UI** - Responsive design with Tailwind CSS  
✅ **Dark Mode** - Theme switching support  
✅ **Navigation** - Bottom tab navigator with nested stack navigation  
✅ **State Management** - Zustand for app state  
✅ **Data Fetching** - React Query for API calls  
✅ **Forms** - React Hook Form with validation  
✅ **Notifications** - Push notification support  
✅ **Offline Support** - Expo offline capabilities  

## 📋 Prerequisites

### System Requirements
- **Node.js**: 18+ ([Download](https://nodejs.org/))
- **npm** or **pnpm**: comes with Node.js
- **Expo CLI**: Install globally

### For iOS Development
- **macOS**: Required for iOS development
- **Xcode**: 14+ (install from App Store or [developer.apple.com](https://developer.apple.com/))
- **Cocoapods**: `sudo gem install cocoapods`
- **iOS Device** or **Simulator**: For testing

### For Android Development
- **Android Studio**: Latest version
- **Android SDK**: API 33+
- **Android Emulator** or **Physical Device**: For testing
- **Java Development Kit (JDK)**: 17 or higher

## 🚀 Quick Start

### 1. Install Global Dependencies

```bash
# Install Expo CLI
npm install -g expo-cli

# Verify installation
expo --version
```

### 2. Install Project Dependencies

```bash
cd mobile
pnpm install
# or
npm install
```

### 3. Start Development Server

```bash
# Start Expo development server
pnpm start
# or
npm start
```

This will show a QR code in the terminal for testing on your device.

### 4. Run on Device/Simulator

#### iOS (macOS only)
```bash
# Run on iOS Simulator
pnpm ios
# or
npm run ios

# Or press 'i' in the terminal after running 'pnpm start'
```

#### Android
```bash
# Run on Android Emulator
pnpm android
# or
npm run android

# Or press 'a' in the terminal after running 'pnpm start'
```

#### Physical Device (Any Platform)
1. Download Expo Go app from App Store or Play Store
2. Scan the QR code shown in terminal
3. App opens in Expo Go for testing

## 📂 Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── CategoriesScreen.tsx
│   │   ├── ExamsScreen.tsx
│   │   ├── InstitutionsScreen.tsx
│   │   ├── NewsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── CoursesScreen.tsx
│   │   ├── CourseDetailScreen.tsx
│   │   └── InstitutionDetailScreen.tsx
│   ├── components/       # Reusable components
│   ├── hooks/           # Custom hooks
│   ├── contexts/        # Context providers (Theme)
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   └── services/        # API services
├── assets/
│   ├── fonts/           # Custom fonts
│   ├── images/          # Images and icons
│   └── icons/
├── App.tsx              # Root component
├── app.json             # Expo config
├── eas.json             # EAS Build config
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript config
```

## 🎨 Customization

### Change App Name

Edit `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug"
  }
}
```

### Change Colors/Theme

Edit `src/contexts/ThemeContext.tsx` and modify the color scheme.

### Update App Icons

1. Replace `assets/icon.png`, `assets/adaptive-icon.png`, `assets/splash.png`
2. Recommended: Use [Expo Icon Generator](https://www.figma.com/file/0dpTKIGpJ8JELf9tTqGqQc)

## 🔧 Development Commands

```bash
# Start dev server
pnpm start

# Run iOS (macOS only)
pnpm ios

# Run Android
pnpm android

# Run web version
pnpm web

# Build for iOS (generates .ipa)
pnpm build:ios

# Build for Android (generates .apk/.aab)
pnpm build:android

# Server for EAS Build (cloud builds)
pnpm build

# Type check
pnpm type-check

# Lint code
pnpm lint

# Format code
pnpm format

# Eject from Expo (advanced - not recommended)
pnpm eject
```

## 🏗️ Building for Distribution

### Option 1: EAS Build (Recommended - Easiest)

EAS Build allows you to build your app on Expo's servers without needing a Mac for iOS builds.

#### Setup

```bash
# Install EAS CLI
npm install -g eas-cli

# Authenticate with Expo account
eas login

# Initialize EAS (follow prompts)
eas build:configure
```

#### Build iOS

```bash
# Build for iOS (App Store)
eas build --platform ios

# Or preview build
eas build --platform ios -- preview
```

Requires:
- Apple Developer Account ($99/year)
- Configured in `eas.json`
- Signing certificate setup

#### Build Android

```bash
# Build for Google Play
eas build --platform android

# Or preview build
eas build --platform android --preview
```

Requires:
- Google Play Developer Account ($25 one-time)
- Signing key setup

### Option 2: Local Build (iOS - macOS only)

```bash
# Install dependencies
npx expo prebuild --clean

# Build with Xcode
cd ios
xcodebuild -workspace Regional\ Academy.xcworkspace -scheme\ Regional\ Academy -configuration Release

# Or use Expo
expo run:ios --release
```

### Option 3: Local Build (Android)

```bash
# Setup environment variables
export ANDROID_HOME=~/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools

# Clean previous builds
npx expo prebuild --clean

# Build APK
cd android
./gradlew assembleRelease

# Or use Expo
expo run:android --release
```

## 📱 App Store Submission

### iOS App Store

1. **Create Apple Developer Account** - [developer.apple.com](https://developer.apple.com)
2. **Create App ID** - In Apple Developer portal
3. **Create Certificate** - Signing certificate for development
4. **Create Provisioning Profile**
5. **Build with EAS**:
   ```bash
   eas build --platform ios
   ```
6. **Submit with EAS**:
   ```bash
   eas submit --platform ios
   ```
7. **Review Process** - Apple reviews (1-48 hours typically)

### Google Play Store

1. **Create Google Play Developer Account** - [play.google.com/console](https://play.google.com/console)
2. **Create App** - Fill in basic information
3. **Sign Up for Google Play Signing** - Google signs your APK/AAB
4. **Build with EAS**:
   ```bash
   eas build --platform android --release
   ```
5. **Upload APK/AAB** to Google Play Console
6. **Fill Metadata** - Description, screenshots, privacy policy
7. **Submit for Review** - Usually approved within 2-3 hours
8. **Rollout** - Start with 5%, then 25%, 50%, 100%

## 🔐 Environment Variables

Create `.env.local`:

```env
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_APP_NAME=Regional Academy
```

Access in code:
```typescript
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
```

## 🧪 Testing

### Unit Testing

```bash
pnpm test
```

### Manual Testing Checklist

- [ ] Test on iOS device/simulator
- [ ] Test on Android device/simulator
- [ ] Test dark mode
- [ ] Test all navigation
- [ ] Test offline capabilities
- [ ] Test with slow 3G network
- [ ] Test form submissions
- [ ] Test image loading
- [ ] Test touch interactions

## 🐛 Troubleshooting

### Expo CLI Issues

```bash
# Clear cache
expo config clear

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Reset project
expo start --clear
```

### iOS Build Issues

```bash
# Clear build cache
cd ios
rm -rf Pods Podfile.lock
cd ..
npx expo prebuild --clean

# Reinstall pods
cd ios
pod install
cd ..
```

### Android Build Issues

```bash
# Clear build cache
cd android
./gradlew clean
cd ..

# Rebuild
cd android
./gradlew assembleRelease
cd ..
```

### Device Not Appearing

```bash
# iOS
open -a Simulator

# Android
emulator -avd Pixel_4_API_31

# Check connected devices
adb devices
```

## 📊 Monitoring & Analytics

### Integrate Firebase

```bash
npm install @react-native-firebase/app @react-native-firebase/analytics
```

Add to `App.tsx`:
```typescript
import analytics from '@react-native-firebase/analytics';

// Track screen views
const navigationRef = useNavigationContainerRef();

useEffect(() => {
  const state = navigationRef?.getCurrentRoute();
  await analytics().logScreenView({
    screen_name: state?.name || 'Unknown',
    screen_class: state?.name,
  });
}, [navigationRef]);
```

## 🚀 Performance Optimization

### Bundle Size

```bash
# Analyze bundle size
npx expo-bundle-analyzer build/app.tar.gz
```

### Code Splitting

Use `React.lazy()` and `Suspense` for lazy loading.

### Image Optimization

- Use WebP format when possible
- Compress images (TinyPNG, ImageOptim)
- Use appropriate sizes for different screen densities

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [App Store Connect](https://appstoreconnect.apple.com/)
- [Google Play Console](https://play.google.com/console/)

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push branch: `git push origin feature/your-feature`
4. Open pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check Expo documentation
2. Search existing GitHub issues
3. Create new issue with details
4. Contact development team

---

**Happy coding! 🚀**

The mobile app is ready for development, testing, and production deployment!
