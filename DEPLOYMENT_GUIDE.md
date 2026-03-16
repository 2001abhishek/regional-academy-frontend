# Mobile App Deployment Guide

## Quick Deploy Checklist

- [ ] Install dependencies with `pnpm install`
- [ ] Update app icons (192x192, 512x512 PNGs)
- [ ] Verify manifest.json colors and metadata
- [ ] Run Lighthouse audit (score should be 90+)
- [ ] Test on real iOS and Android devices
- [ ] Test offline functionality
- [ ] Enable HTTPS in production
- [ ] Deploy to production
- [ ] Submit to app stores (optional)

## Deployment Platforms

### 1. Vercel (Recommended for Next.js)

**Why Vercel?**
- Optimized for Next.js
- Automatic HTTPS
- Global CDN
- Free tier available
- One-click deployments

**Steps:**

1. **Connect Repository**
   ```bash
   # Push code to GitHub
   git push origin main
   ```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Framework: Next.js (auto-detected)
   - Click "Deploy"

3. **Custom Domain**
   - Go to Project → Settings → Domains
   - Add custom domain
   - Update DNS records as shown

4. **Environment Variables** (if needed)
   - Go to Settings → Environment Variables
   - Add variables (DATABASE_URL, API_KEY, etc.)
   - Redeploy

**Command Line:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 2. Netlify

**Steps:**

1. **Connect Repository**
   ```bash
   # Ensure code is on GitHub
   git push origin main
   ```

2. **Deploy via Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub
   - Select repository
   - Build command: `pnpm build` or `npm run build`
   - Publish directory: `.next`
   - Click "Deploy"

3. **Custom Domain**
   - Domain settings → Custom domains
   - Add your domain

### 3. AWS Amplify

**Steps:**

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize Amplify
amplify init

# Add hosting
amplify add hosting

# Publish
amplify publish
```

### 4. Docker + Cloud Run (Google Cloud)

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "start"]
```

**Deploy:**
```bash
# Build image
docker build -t regional-academy-pwa .

# Push to Google Container Registry
docker tag regional-academy-pwa gcr.io/PROJECT_ID/regional-academy-pwa
docker push gcr.io/PROJECT_ID/regional-academy-pwa

# Deploy to Cloud Run
gcloud run deploy regional-academy \
  --image gcr.io/PROJECT_ID/regional-academy-pwa \
  --region us-central1 \
  --allow-unauthenticated
```

### 5. GitHub Pages (Static Site)

**Note:** Requires static export

1. **Update next.config.mjs:**
   ```javascript
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
   }
   ```

2. **Deploy:**
   ```bash
   npm run build
   # Contents of 'out' folder pushed to gh-pages branch
   ```

## Pre-Deployment Checklist

### Security
- [ ] Remove console.logs in production
- [ ] Add security headers in next.config.mjs
- [ ] Enable HTTPS only
- [ ] Set Content Security Policy
- [ ] Implement rate limiting
- [ ] Sanitize user inputs

```javascript
// next.config.mjs
const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  }
]
```

### Performance
- [ ] Minify and compress assets
- [ ] Optimize images
- [ ] Enable gzip compression
- [ ] Set proper cache headers
- [ ] Code splitting enabled
- [ ] Lazy load routes

### PWA Specific
- [ ] manifest.json is valid
- [ ] App icons exist and are correct size
- [ ] Service worker registers successfully
- [ ] Offline functionality works
- [ ] HTTPS enabled (production)
- [ ] All meta tags present

### Testing
- [ ] Lighthouse score 90+
- [ ] Mobile speed score 90+
- [ ] SEO score 100
- [ ] Test on iPhone (Safari)
- [ ] Test on Android (Chrome)
- [ ] Test offline mode
- [ ] Test on slow 3G network
- [ ] Test touch interactions

## Performance Optimization

### Image Optimization

```typescript
// Good: Using Next.js Image
import Image from 'next/image'

export default function Hero() {
  return (
    <Image
      src="/hero.png"
      alt="Hero"
      width={1200}
      height={600}
      priority
      quality={80}
      placeholder="blur"
    />
  )
}
```

### Dynamic Imports

```typescript
// Lazy load heavy components
const HeavyComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <Skeleton />,
})
```

### Route Prefetching

```typescript
import Link from 'next/link'

export default function Nav() {
  return (
    <Link href="/courses" prefetch={true}>
      Courses
    </Link>
  )
}
```

## Monitoring & Analytics

### Vercel Analytics (Built-in)
- Monitor Web Vitals
- Track page performance
- View user analytics

### Google Analytics

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/next'

export default function RootLayout() {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Sentry (Error Tracking)

```bash
npm install @sentry/nextjs
```

```javascript
// next.config.mjs
import withSentryConfig from "@sentry/nextjs/withSentryConfig"

export default withSentryConfig(nextConfig, {
  org: "your-org",
  project: "regional-academy",
})
```

## Debugging Production Issues

### View Logs

**Vercel:**
```bash
vercel logs
```

**Netlify:**
- Netlify Dashboard → Deploys → Deploy logs

**Cloud Run:**
```bash
gcloud run logs read regional-academy --limit=50
```

### Remote Debugging

```bash
# Connect to production server
ssh user@production-server

# View logs
tail -f /var/log/app.log

# Check service status
systemctl status regional-academy
```

## Post-Deployment

### Submit to App Stores

#### Google Play Store
1. Create developer account ($25 one-time fee)
2. Use Android App Bundle builder
3. Upload APK/AAB file
4. Fill store listing
5. Submit for review

#### Apple App Store
1. Enroll in Apple Developer Program ($99/year)
2. Create App ID
3. Build and sign app with certificates
4. Upload via App Store Connect
5. Fill metadata and submit

#### Microsoft Store
1. Register as developer ($19)
2. Create app package
3. Submit for certification
4. Review process: 2-24 hours

### Monitoring After Launch

- [ ] Monitor error rates
- [ ] Track user acquisition
- [ ] Monitor performance metrics
- [ ] Respond to user reviews
- [ ] Fix bugs reported by users
- [ ] Plan feature updates

## Troubleshooting Deployment

### Build Fails
```bash
# Check logs
npm run build

# Clear cache
rm -rf .next
pnpm install --force
npm run build
```

### Service Worker Issues
- Clear browser cache
- Unregister old service workers
- Check manifest.json validity
- Verify HTTPS in production

### Images Not Loading
- Check image paths
- Verify `next.config.mjs` image config
- Check CDN configuration
- Review CORS headers

### App Not Installable
- Verify manifest.json is valid
- Check icon sizes and formats
- Ensure HTTPS is enabled
- Check app name is in manifest
- Wait 24-48 hours for app store indexing

## Cost Estimation

| Platform | Free Tier | Paid | Notes |
|----------|-----------|------|-------|
| Vercel | 50GB bandwidth | $20+/month | Recommended |
| Netlify | 300 build mins/month | $19+/month | Good for static |
| AWS | 1 year free | Variable | Cost-effective for large apps |
| Google Cloud | $300 credit | Variable | Good performance |
| Docker + VPS | N/A | $5-20/month | Most control |

## Next Steps After Deployment

1. **Promote Your App**
   - Share link on social media
   - Create marketing campaign
   - Encourage app store reviews

2. **Gather User Feedback**
   - In-app feedback form
   - Google Analytics
   - App store reviews

3. **Iterate and Improve**
   - Fix bugs from user reports
   - Add requested features
   - Optimize based on analytics

4. **Scale Infrastructure**
   - Monitor traffic growth
   - Upgrade as needed
   - Add CDN caching
   - Implement load balancing

---

**Good luck with your deployment! 🚀**
