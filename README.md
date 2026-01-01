# RigLedger Portfolio Website

A production-ready, single-page portfolio website for the RigLedger Android app — a professional drilling ledger management application.

## Features

- **Modern Design**: Clean, light-themed interface with glass-morphism effects
- **Responsive**: Mobile-first design that works beautifully on all devices
- **Accessible**: WCAG AA compliant with semantic HTML, ARIA labels, and keyboard navigation
- **Performant**: Optimized for Lighthouse scores 90+ with lazy loading and code splitting
- **Animated**: Smooth micro-interactions with reduced motion support

## Tech Stack

- **React 18** - UI library
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library for statistics visualization

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/AshwinSudhakar/RigLedger.git
cd rig-ledger-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
rig-ledger-portfolio/
├── public/
│   ├── logo.svg              # App logo/favicon
│   └── screenshots/          # App screenshots (PNG/WebP)
│       ├── home.png
│       ├── ledger.png
│       ├── vehicles.png
│       └── ...
├── src/
│   ├── components/
│   │   ├── icons/
│   │   │   ├── Icons.jsx     # SVG icon components
│   │   │   └── Logo.jsx      # Logo component
│   │   ├── Navigation.jsx    # Floating glass navbar
│   │   ├── Hero.jsx          # Hero section with device mockup
│   │   ├── Features.jsx      # Feature cards grid
│   │   ├── Gallery.jsx       # Screenshot gallery
│   │   ├── Stats.jsx         # Statistics visualization
│   │   ├── Changelog.jsx     # Version & changelog
│   │   ├── Lightbox.jsx      # Image lightbox modal
│   │   └── Footer.jsx        # Footer component
│   ├── data/
│   │   └── screenshots.js    # Screenshot data/metadata
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
└── package.json
```

## Configuration

### Updating Links

Edit `src/App.jsx` to update the configuration:

```javascript
export const CONFIG = {
  apkUrl: 'https://github.com/YourUsername/RigLedger/releases/download/v1.0.3/RigLedger-v1.0.3.apk',
  repoUrl: 'https://github.com/YourUsername/RigLedger',
  releasesUrl: 'https://github.com/YourUsername/RigLedger/releases',
  version: '1.0.3',
}
```

### Adding Screenshots

1. Place your app screenshots in `public/screenshots/`
2. Update `src/data/screenshots.js` with the correct file paths and metadata:

```javascript
export const screenshots = [
  {
    id: 1,
    src: '/screenshots/home.png',
    alt: 'Home Screen',
    title: 'Home Dashboard',
    description: 'Overview of your drilling operations',
  },
  // Add more screenshots...
]
```

### Updating Changelog

Edit the `changelog` array in `src/components/Changelog.jsx`:

```javascript
const changelog = [
  {
    version: '1.0.4',
    date: '2026-01-15',
    changes: [
      'New feature description',
      'Bug fix description',
    ],
  },
  // Previous versions...
]
```

## Customization

### Colors

The brand gradient uses:
```
linear-gradient(90deg, #252B49, #315D9A, #618DCE)
```

Category colors:
- **Diesel**: `#F59E0B` (amber)
- **PVC**: `#3B82F6` (blue)
- **Bit**: `#10B981` (green)
- **Hammer**: `#8B4513` (brown)

Edit `tailwind.config.js` to customize colors.

### Fonts

- **Sans-serif**: Inter (body text)
- **Monospace**: Source Code Pro (version numbers, stats)

## Deployment

### GitHub Pages

```bash
# Build the project
npm run build

# The dist/ folder is ready to deploy
# Push to gh-pages branch or configure GitHub Actions
```

### Netlify

1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Skip link for screen readers
- Respects `prefers-reduced-motion`
- High contrast text (WCAG AA)

## Performance Optimizations

- Lazy loading images
- Code splitting (vendor, motion, charts)
- Optimized animations with GPU acceleration
- Minimal bundle size
- WebP fallbacks for images

## Browser Support

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## Credits

- Icons: Heroicons / Feather style SVGs
- Fonts: Google Fonts (Inter, Source Code Pro)
- Charts: Recharts
- Animations: Framer Motion

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with precision for the RigLedger project.
