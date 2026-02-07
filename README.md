# Valentine Week - Interactive Love Journey 💕

A beautiful, subtle Valentine Week web experience that unlocks one romantic page per day from Rose Day (Feb 7) through Valentine's Day (Feb 14).

![Valentine Week](https://img.shields.io/badge/Love-Forever-pink?style=for-the-badge)

## ✨ Features

### 🔐 Day-Locked System
- Each day unlocks at midnight (00:00 local time)
- Past days remain accessible
- Future days show a gentle lock with countdown
- Dev mode available for testing all days

### 🎨 Visual Design
- Soft romantic aesthetic with pastel colors
- Minimalist approach - no flashy effects
- Smooth Framer Motion animations
- Responsive mobile-first design
- Custom Google Fonts (Playfair Display, Poppins, Dancing Script)

### 💝 Interactive Days

1. **🌹 Rose Day** - Tap the rose to see petals fall with a heartfelt message
2. **💍 Propose Day** - Answer the question with sweet response options
3. **🍫 Chocolate Day** - Unwrap chocolates to reveal sweet messages
4. **🧸 Teddy Day** - Hug the teddy bear with tap interactions
5. **🤝 Promise Day** - Write and save promises to localStorage
6. **🤗 Hug Day** - Long-press for a warm, immersive hug experience
7. **💋 Kiss Day** - Screen blur effect with cascading hearts
8. **❤️ Valentine's Day** - Grand finale with confetti and heartfelt message

### 🛠️ Tech Stack
- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Storage**: LocalStorage (for promises)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to project directory
cd valentine-week

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 🧪 Development Mode

To test all days without waiting, enable dev mode:

1. Open `src/utils/dateUtils.js`
2. Change `export const DEV_MODE = false;` to `export const DEV_MODE = true;`
3. All days will be unlocked

**Remember to set it back to `false` before deployment!**

## 📅 Valentine Week Schedule

The app assumes the following dates (2026):
- **Feb 7** - Rose Day 🌹
- **Feb 8** - Propose Day 💍
- **Feb 9** - Chocolate Day 🍫
- **Feb 10** - Teddy Day 🧸
- **Feb 11** - Promise Day 🤝
- **Feb 12** - Hug Day 🤗
- **Feb 13** - Kiss Day 💋
- **Feb 14** - Valentine's Day ❤️

To change years or dates, edit the `VALENTINE_DAYS` array in `src/utils/dateUtils.js`.

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Vite and deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure redirects for React Router:

Create `public/_redirects`:
```
/* /index.html 200
```

## 📂 Project Structure

```
valentine-week/
├── src/
│   ├── components/
│   │   ├── DayCard.jsx          # Reusable day card component
│   │   └── FloatingHearts.jsx   # Background animation
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── RoseDay.jsx          # Individual day pages
│   │   ├── ProposeDay.jsx
│   │   ├── ChocolateDay.jsx
│   │   ├── TeddyDay.jsx
│   │   ├── PromiseDay.jsx
│   │   ├── HugDay.jsx
│   │   ├── KissDay.jsx
│   │   └── ValentineDay.jsx
│   ├── utils/
│   │   └── dateUtils.js          # Date logic & day configuration
│   ├── App.jsx                   # Main app with routing
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  rose: { ... },
  blush: { ... },
  cream: { ... }
}
```

### Fonts
Change fonts in `src/index.css`:
```css
@import url('your-google-fonts-here');
```

### Messages
Update romantic messages directly in each page component.

## 💾 Data Persistence

The app uses LocalStorage to save:
- User promises from Promise Day

Data persists across sessions but is device-specific.

## 🐛 Troubleshooting

**Days not unlocking properly?**
- Check your system date/time
- Verify dates in `src/utils/dateUtils.js`
- Clear browser cache

**Animations choppy on mobile?**
- Reduce floating hearts count in `FloatingHearts.jsx`
- Simplify animations in Framer Motion configs

**Build errors?**
- Delete `node_modules` and run `npm install` again
- Ensure Node.js version is 16+

## 📝 License

This project is created for personal use. Feel free to customize and share! ❤️

## 🤝 Contributing

This is a personal romantic project, but suggestions are welcome:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 💌 Credits

Made with ❤️ for celebrating love in the digital age.

Special thanks to:
- Framer Motion for smooth animations
- Tailwind CSS for beautiful styling
- React team for the amazing framework

---

**Happy Valentine Week! 💕**
