# Deployment Optimization Guide for Vercel

## Current Issues

1. **Video lagging** - 9.6MB video file is too large
2. **Images not loading** - Large image files (1.6MB PNG)
3. **Slow initial load** - Assets not optimized

---

## Solutions

### 1. Video Optimization (CRITICAL)

**Current:** `Hell_Gate_Opens_Demon_Declares_Curse.mp4` = 9.6MB  
**Target:** < 3MB for smooth streaming

#### Option A: Compress Video (Recommended)

```bash
# Install ffmpeg
brew install ffmpeg  # macOS
# or download from https://ffmpeg.org

# Navigate to public folder
cd ~/Desktop/Aparichit/death-dealer/public

# Compress video (reduces to ~2-3MB)
ffmpeg -i Hell_Gate_Opens_Demon_Declares_Curse.mp4 \
  -vcodec libx264 -crf 28 -preset fast \
  -vf "scale=1280:-2" \
  -movflags +faststart \
  Hell_Gate_Opens_Demon_Declares_Curse_optimized.mp4

# Replace original
mv Hell_Gate_Opens_Demon_Declares_Curse_optimized.mp4 Hell_Gate_Opens_Demon_Declares_Curse.mp4
```

**Parameters explained:**
- `-crf 28`: Compression quality (23-28 is good, higher = smaller file)
- `-preset fast`: Encoding speed
- `-vf "scale=1280:-2"`: Resize to 1280px width (maintains aspect ratio)
- `-movflags +faststart`: Enables streaming (video starts playing before fully loaded)

#### Option B: Use External Hosting

Upload video to:
- **Cloudinary** (free tier: 25GB storage)
- **Vimeo** (free tier available)
- **YouTube** (embed as unlisted)

Then update the video source:
```tsx
<source src="https://your-cdn.com/video.mp4" type="video/mp4" />
```

---

### 2. Image Optimization

**Current issues:**
- `Halloween-Background-Horror-Theme-Graphics-80057141-1.png` = 1.6MB
- `15408-dark-angel-of-death-with-light-in-hands-getty.jpg` = 345KB

#### Optimize Images

```bash
cd ~/Desktop/Aparichit/death-dealer/public

# Install imagemagick
brew install imagemagick  # macOS

# Optimize PNG (reduces to ~400KB)
convert Halloween-Background-Horror-Theme-Graphics-80057141-1.png \
  -quality 85 -resize 1920x \
  Halloween-Background-Horror-Theme-Graphics-80057141-1_optimized.png

# Optimize JPG (reduces to ~150KB)
convert 15408-dark-angel-of-death-with-light-in-hands-getty.jpg \
  -quality 80 -resize 1920x \
  15408-dark-angel-of-death-with-light-in-hands-getty_optimized.jpg

# Replace originals
mv Halloween-Background-Horror-Theme-Graphics-80057141-1_optimized.png Halloween-Background-Horror-Theme-Graphics-80057141-1.png
mv 15408-dark-angel-of-death-with-light-in-hands-getty_optimized.jpg 15408-dark-angel-of-death-with-light-in-hands-getty.jpg
```

#### Or use online tools:
- **TinyPNG** - https://tinypng.com (PNG/JPG compression)
- **Squoosh** - https://squoosh.app (Google's image optimizer)

---

### 3. Audio Optimization

**Current:** `the_conjuring.mp3` = 316KB (this is fine, but can be smaller)

```bash
# Optional: Reduce audio quality slightly
ffmpeg -i the_conjuring.mp3 -b:a 128k the_conjuring_optimized.mp3
mv the_conjuring_optimized.mp3 the_conjuring.mp3
```

---

### 4. Vercel Configuration

Create `vercel.json` in project root:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/index.html",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    }
  ]
}
```

---

### 5. Build Optimization

Update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'framer-motion': ['framer-motion'],
          'react-vendor': ['react', 'react-dom']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

---

### 6. Loading States (Already Implemented)

The video now shows a loading spinner while buffering, which improves perceived performance.

---

## Quick Fix Checklist

- [ ] Compress video to < 3MB
- [ ] Optimize PNG images to < 500KB
- [ ] Optimize JPG images to < 200KB
- [ ] Add `vercel.json` for caching
- [ ] Test on slow 3G connection
- [ ] Check Vercel deployment logs for errors
- [ ] Verify all files are in `public/` folder
- [ ] Commit and push changes to GitHub
- [ ] Redeploy on Vercel

---

## Testing Performance

### Local Testing
```bash
# Build production version
npm run build

# Preview production build
npm run preview

# Check bundle size
npm run build -- --mode production
```

### Vercel Testing
1. Check deployment logs: https://vercel.com/your-project/deployments
2. Use Vercel Analytics (free tier available)
3. Test with Chrome DevTools:
   - Open DevTools (F12)
   - Go to Network tab
   - Throttle to "Slow 3G"
   - Reload page

---

## File Size Targets

| Asset Type | Current | Target | Status |
|------------|---------|--------|--------|
| Video | 9.6MB | < 3MB | ❌ Too large |
| PNG Images | 1.6MB | < 500KB | ❌ Too large |
| JPG Images | 345KB | < 200KB | ⚠️ Could be smaller |
| Audio | 316KB | < 200KB | ✅ Acceptable |
| Total Bundle | ? | < 500KB | ? |

---

## Common Vercel Issues

### Issue: "Files not found"
**Solution:** Ensure files are in `public/` folder and names match exactly (case-sensitive)

### Issue: "Video won't play"
**Solution:** 
- Add `playsInline` attribute (already done)
- Add `preload="auto"` (already done)
- Ensure video is H.264 encoded

### Issue: "Slow loading"
**Solution:**
- Compress assets
- Enable caching with `vercel.json`
- Use CDN for large files

### Issue: "Build fails"
**Solution:**
- Check Vercel logs
- Ensure `node_modules` is in `.gitignore`
- Verify `package.json` scripts are correct

---

## After Optimization

Expected improvements:
- **Initial load:** 3-5 seconds → < 2 seconds
- **Video start:** 5-10 seconds → < 2 seconds
- **Total page size:** ~15MB → < 5MB
- **Lighthouse score:** ~60 → 90+

---

## Need Help?

1. Check Vercel deployment logs
2. Test locally with `npm run build && npm run preview`
3. Use Chrome DevTools Network tab
4. Check browser console for errors

---

**Last Updated:** November 2024  
**Status:** Optimization in progress
