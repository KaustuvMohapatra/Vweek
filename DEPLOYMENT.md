# 🚀 Valentine Week - Deployment Guide

## Quick Start Options

### Option 1: Instant Preview (No Installation)
Open `demo.html` directly in your browser for an immediate preview of the landing page!

### Option 2: Full Development Setup

```bash
cd valentine-week
npm install
npm run dev
```

Visit http://localhost:5173

## 📦 Production Deployment

### Deploy to Vercel (Recommended - Free)

1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd valentine-week
   vercel
   ```
   
   Or simply:
   - Push to GitHub
   - Connect repository in Vercel dashboard
   - Auto-deploy on every push

**Vercel automatically detects Vite projects!**

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy `dist` folder**
   - Drag & drop `dist` folder to Netlify
   - Or use Netlify CLI:
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Configure redirects** (important for React Router)
   Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/valentine-week",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/valentine-week/'
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## ⚙️ Configuration

### Setting Production Date Mode

**CRITICAL:** Before deploying, set DEV_MODE to false!

Edit `src/utils/dateUtils.js`:
```javascript
export const DEV_MODE = false; // ← Change this!
```

### Customizing Dates

To change Valentine Week dates, edit `VALENTINE_DAYS` in `src/utils/dateUtils.js`:

```javascript
{
  id: 'rose',
  name: 'Rose Day',
  date: '2027-02-07', // ← Change year
  emoji: '🌹',
  // ...
}
```

### Environment Variables (Optional)

Create `.env` file for custom configurations:
```env
VITE_VALENTINE_YEAR=2026
VITE_DEV_MODE=false
```

Then use in code:
```javascript
const year = import.meta.env.VITE_VALENTINE_YEAR || 2026;
```

## 🎨 Customization Tips

### Change Color Scheme
Edit `tailwind.config.js`:
```javascript
colors: {
  rose: { /* your colors */ },
  blush: { /* your colors */ },
}
```

### Add Background Music
In any day page, add:
```javascript
const audio = new Audio('/path/to/music.mp3');
if (musicPlaying) audio.play();
```

### Modify Messages
Update romantic messages directly in page components (`src/pages/*.jsx`)

## 🐛 Troubleshooting

### Issue: Days not unlocking
- Check system date/time
- Verify dates in `dateUtils.js`
- Ensure DEV_MODE is false in production

### Issue: Build fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Router not working on deployed site
- Add redirect rules (see deployment sections above)
- Check `base` in vite.config.js matches your deployment path

### Issue: Fonts not loading
- Verify internet connection (uses Google Fonts CDN)
- Check browser console for errors
- Fonts are preconnected in index.html

## 📊 Performance Optimization

### Reduce Bundle Size
```bash
npm run build -- --mode production
```

### Lazy Load Pages
```javascript
const RoseDay = lazy(() => import('./pages/RoseDay'));
```

### Optimize Images
- Use WebP format
- Compress assets
- Lazy load images

## 🔒 Security Checklist

- [ ] Set DEV_MODE to false
- [ ] Remove console.log statements
- [ ] Validate all user inputs
- [ ] Set proper CORS headers
- [ ] Use HTTPS (automatic on Vercel/Netlify)

## 📱 Testing Checklist

- [ ] Test on Chrome, Firefox, Safari
- [ ] Test on mobile devices
- [ ] Test day-lock logic
- [ ] Test localStorage persistence
- [ ] Test all interactive elements
- [ ] Test with slow 3G network
- [ ] Test keyboard navigation
- [ ] Test with screen reader

## 🌐 Domain Setup

### Custom Domain on Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Custom Domain on Netlify
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration steps

## 📈 Analytics (Optional)

Add Google Analytics in `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎉 Launch Checklist

Before sharing with your loved one:

- [ ] DEV_MODE is false
- [ ] Dates are correct for your year
- [ ] All pages tested
- [ ] Messages customized
- [ ] Custom domain set up (optional)
- [ ] HTTPS enabled
- [ ] Mobile tested
- [ ] Share link ready!

## 💌 Support

For issues or questions:
1. Check the README.md
2. Review this deployment guide
3. Check browser console for errors
4. Verify all files are present

---

**Happy deploying! May your Valentine Week be unforgettable! 💕**
