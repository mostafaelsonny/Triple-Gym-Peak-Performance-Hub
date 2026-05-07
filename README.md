# TRIPLE GYM — Premium Fitness Website

A production-ready React.js website for Triple Gym, Egypt's premier fitness brand.
Featuring dark/gold premium design, smooth animations, full responsiveness, and 7 complete pages.

---

## 🗂 Folder Structure

```
triple-gym/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── data/
│   │       └── siteData.js          # All dummy content & data
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.js            # Sticky navbar with hamburger menu
│   │   │   ├── Navbar.module.css
│   │   │   ├── Footer.js            # Full footer with newsletter
│   │   │   └── Footer.module.css
│   │   └── sections/
│   │       ├── HeroSection.js       # Full-screen hero with stats bar
│   │       ├── HeroSection.module.css
│   │       ├── AboutPreview.js      # Split layout with image collage
│   │       ├── AboutPreview.module.css
│   │       ├── WhyChooseUs.js       # 6 feature cards with animations
│   │       ├── WhyChooseUs.module.css
│   │       ├── ProgramsOverview.js  # Interactive tab-based program viewer
│   │       ├── ProgramsOverview.module.css
│   │       ├── PersonalTraining.js  # Split layout with stats overlay
│   │       ├── PersonalTraining.module.css
│   │       ├── Testimonials.js      # Custom carousel with thumbnails
│   │       ├── Testimonials.module.css
│   │       ├── CTABanner.js         # Gold accent CTA with countdown
│   │       └── CTABanner.module.css
│   ├── hooks/
│   │   └── useScrollAnimation.js   # Intersection Observer hook
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── AboutPage.js            # Story, mission, timeline, gallery, trainers
│   │   ├── AboutPage.module.css
│   │   ├── MembershipsPage.js      # Pricing cards + FAQ accordion
│   │   ├── MembershipsPage.module.css
│   │   ├── LocationsPage.js        # Branch selector + Google Maps embed
│   │   ├── LocationsPage.module.css
│   │   ├── ProgramsPage.js         # Detailed alternating program cards
│   │   ├── ProgramsPage.module.css
│   │   ├── FranchisePage.js        # Investment details + inquiry form
│   │   ├── FranchisePage.module.css
│   │   ├── ContactPage.js          # Contact form + hours + social links
│   │   └── ContactPage.module.css
│   ├── App.js                       # Router setup
│   ├── index.css                    # Global styles & design tokens
│   └── index.js                     # Entry point
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation & Development

```bash
# Navigate to project folder
cd triple-gym

# Install dependencies
npm install

# Start development server
npm start
```

The site will open at `http://localhost:3000`

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `/build` folder.

---

## ☁️ Deployment Options

### Option 1: Netlify (Recommended — Free)

1. Create an account at [netlify.com](https://www.netlify.com)
2. Run `npm run build` locally
3. Drag and drop the `/build` folder into Netlify's deploy interface
   
   **OR** deploy from Git:
   1. Push your project to GitHub
   2. In Netlify: New site → Import from Git → Select your repo
   3. Build command: `npm run build`
   4. Publish directory: `build`
   5. Click Deploy

### Option 2: Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — Framework: Create React App
```

Or connect your GitHub repo at [vercel.com](https://www.vercel.com)

### Option 3: GitHub Pages

```bash
# Add homepage to package.json:
"homepage": "https://yourusername.github.io/triple-gym"

# Install gh-pages
npm install --save-dev gh-pages

# Add scripts to package.json:
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

### Option 4: AWS S3 + CloudFront

1. Run `npm run build`
2. Create an S3 bucket with static website hosting enabled
3. Upload contents of `/build` folder
4. Set bucket policy for public read access
5. (Optional) Create CloudFront distribution for CDN + HTTPS

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Gold | `#C9A84C` |
| Black | `#080808` |
| Charcoal | `#111111` |
| Display Font | Bebas Neue |
| Body Font | Barlow |
| Condensed Font | Barlow Condensed |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| react-router-dom | Client-side routing |
| react-helmet-async | SEO meta tags |
| react-intersection-observer | Scroll animations |
| react-icons | Icon library |

---

## ✨ Features

- ✅ 7 fully designed pages
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Scroll-triggered animations throughout
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ SEO meta tags on all pages
- ✅ ARIA labels for accessibility
- ✅ CSS Modules for scoped styling
- ✅ Dark theme with gold accent system
- ✅ Google Maps embeds on Locations & Contact pages
- ✅ Interactive program tabs, testimonial carousel, FAQ accordion
- ✅ Working contact forms with success states
- ✅ Image lightbox in Gallery
- ✅ CSS animations (no extra libraries needed)

---

## 🔧 Customization

1. **Content**: Edit `/src/assets/data/siteData.js` to update all text, images, prices, and locations
2. **Colors**: Update CSS variables in `/src/index.css` under `:root`
3. **Images**: Replace Unsplash URLs with your own hosted images
4. **Logo**: Edit the logo text in `Navbar.js` and `Footer.js`

---

Built with ❤️ for Triple Gym | React 18 + CSS Modules
