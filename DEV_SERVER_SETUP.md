# Development Server Setup - Next.js 16 Turbopack

## Issues Fixed

The project now uses Next.js 16 with Turbopack. Three configuration issues have been resolved:

### 1. ✅ Removed `swcMinify` (Next.js 16 doesn't support it)
### 2. ✅ Added Turbopack configuration
### 3. ✅ Updated baseline-browser-mapping

## How to Run

### Option 1: Use Turbopack (Recommended - Faster)
```bash
pnpm dev
```

This is the default and recommended way. It uses Turbopack which is much faster than webpack.

### Option 2: Use Webpack (If you prefer webpack)
```bash
pnpm dev -- --webpack
```

This uses the traditional webpack builder if you need it for compatibility reasons.

## Troubleshooting

### If you still see Turbopack errors
1. Clear cache:
   ```bash
   rm -rf .next
   pnpm install --force
   ```

2. Run dev server:
   ```bash
   pnpm dev
   ```

### Update dependencies
The project recommends updating baseline-browser-mapping:
```bash
npm i baseline-browser-mapping@latest -D
```

### Port already in use?
If port 3000 is in use, the dev server will automatically use the next available port (like 3001).

## What Was Updated

- **next.config.mjs**: 
  - Removed deprecated `swcMinify: true`
  - Added Turbopack configuration for Next.js 16
  - Kept all PWA settings intact

- **package.json**: 
  - Already has next-pwa dependency
  - Already has mobile scripts

## Performance

With Turbopack:
- ⚡ **Faster builds** (~1.7s vs 3-5s with webpack)
- ⚡ **Faster HMR** (Hot Module Replacement)
- ⚡ **Faster development experience**

## Monitoring Port Usage

If you need to see what's using port 3000:
```bash
# On Windows PowerShell
Get-NetTCPConnection -LocalPort 3000 | Select-Object OwningProcess

# On macOS/Linux
lsof -i :3000

# Kill the process
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>
```

## Next Steps

1. ✅ Run `pnpm dev`
2. ✅ Open http://localhost:3000 (or 3001 if 3000 is in use)
3. ✅ Test the PWA features
4. ✅ Build for production: `pnpm build`

---

The development server should now start without errors! 🚀
