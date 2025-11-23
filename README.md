# PainFree Protocol™ Landing Page

A high-converting landing page for a chronic pain management program using evidence-based open-label placebo + pain neuroscience + AI coaching.

## 🚀 Quick Start

1. Open `index.html` in a web browser
2. The page is fully functional with vanilla HTML/CSS/JS (no build step required)

## 📁 Project Structure

```
placebofit/
├── index.html              # Main landing page
├── css/
│   ├── reset.css          # CSS reset
│   ├── variables.css      # Design tokens (colors, typography, spacing)
│   ├── base.css           # Base styles
│   ├── layout.css         # Layout utilities
│   └── sections/          # Section-specific styles
│       ├── hero.css
│       ├── problem.css
│       ├── solution.css
│       ├── how-it-works.css
│       ├── testimonials.css
│       ├── science.css
│       ├── pricing.css
│       ├── guarantee.css
│       ├── faq.css
│       ├── final-cta.css
│       └── footer.css
├── js/
│   ├── main.js            # Main coordination & utilities
│   ├── faq-accordion.js   # FAQ accordion functionality
│   ├── countdown-timer.js # Countdown timer
│   ├── smooth-scroll.js   # Smooth scrolling navigation
│   └── analytics.js       # Event tracking
└── images/                # Image assets (need to be added)
```

## 🎨 Design System

### Colors
- **Primary Blue**: #2E5B88 (trust, calm)
- **Accent Green**: #4A9D7E (health, renewal)
- **Neutrals**: #F7F9FB (light bg), #1A2332 (dark text)

### Typography
- **Primary Font**: Inter (sans-serif) - digital-first
- **Secondary Font**: Lora (serif) - warmth for testimonials
- Loaded from Google Fonts

### Spacing
- Mobile-first approach
- Responsive breakpoints: 768px (tablet), 1024px (desktop)
- CSS custom properties for consistency

## ✨ Features

### Interactive Components
1. **FAQ Accordion** - Click to expand/collapse answers
2. **Countdown Timer** - Urgency for cohort enrollment
3. **Smooth Scroll** - CTA buttons scroll to pricing
4. **Analytics Tracking** - Event tracking for CTAs, scroll depth, time on page

### Responsive Design
- Mobile-first (83% of traffic is mobile)
- Touch-friendly: 48px minimum tap targets
- Full-width CTAs on mobile
- Stacked layouts on small screens

### Performance Optimizations
- Lazy loading for images
- Intersection Observer for scroll animations
- Debounced scroll/resize events
- Respects `prefers-reduced-motion`

## 🖼️ Images Needed

Add the following images to complete the landing page:

### Logo
- `images/logo/favicon.svg` - Favicon (32x32px)

### Hero
- `images/hero/hero-person.jpg` - Person walking outdoors, gentle smile (1200x800px)

### Testimonials
- `images/testimonials/sarah-m.jpg` - Woman, 50s, outdoors
- `images/testimonials/marcus-t.jpg` - Man, 40s, with kids
- `images/testimonials/patricia-l.jpg` - Woman, 60s, gardening

### Science
- `images/science/brain-scan.jpg` - PET scan showing opioid receptor activation

**Image Guidelines:**
- Use authentic photos (not stock)
- WebP format for best compression
- Provide 2x versions for retina displays
- Alt text already included in HTML

## 🎯 Conversion Optimization

### Target: 6-12% conversion rate

**Key Elements:**
1. **Hero Section** - Clear value prop, trust signals, strong CTA
2. **Problem Agitation** - Pain points, empathy, hope
3. **Social Proof** - Video testimonials, statistics
4. **Guarantee** - 90-day triple money-back (Tier 2)
5. **Urgency** - Limited spots, countdown timer
6. **Risk Reversal** - Strong guarantees, no-pressure language

### A/B Testing Priorities
1. Headline variations (dream outcome vs. specific results)
2. Hero CTA text ("End My Pain" vs. "Start Journey")
3. Price anchoring (show all 3 vs. lead with Tier 2)
4. Guarantee strength (90-day triple vs. 60-day double)
5. Social proof placement (after hero vs. mid-page)

## 📊 Analytics Setup

The page includes event tracking for:
- CTA button clicks
- Pricing tier interactions
- Video play clicks
- Scroll depth (25%, 50%, 75%, 100%)
- Time on page

**To integrate analytics:**
1. Add Google Analytics gtag.js to `<head>`
2. Or integrate with Mixpanel, Segment, etc.
3. Events will automatically fire via `analytics.js`

## 🔧 Customization

### Update Countdown Timer
Edit `js/countdown-timer.js`:
```javascript
// Set specific date
const targetDate = new Date('2025-12-31T23:59:59');

// Or days from now
const targetDate = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));
```

### Update Colors
Edit `css/variables.css`:
```css
:root {
  --color-primary-blue: #2E5B88;
  --color-accent-green: #4A9D7E;
}
```

### Update Pricing
Edit pricing in `index.html` Section 7

## 📱 Mobile Optimization

- 83% of landing page visits are mobile
- All CTAs are full-width on mobile
- Pricing tiers stack vertically
- Font sizes increase for readability (18px minimum body)
- Touch targets: 48px minimum

## ♿ Accessibility

- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`)
- Proper heading hierarchy
- ARIA labels for accordion
- Keyboard navigation support
- Focus states on interactive elements
- Alt text for images
- Color contrast: 4.5:1 minimum (WCAG AA)

## 🚀 Deployment

This is a static site - deploy to:
- **Netlify** - Drag & drop folder
- **Vercel** - Connect GitHub repo
- **GitHub Pages** - Push to gh-pages branch
- **AWS S3** - Static website hosting

No build step required!

## 📈 Performance Benchmarks

**Target Metrics:**
- Lighthouse Performance: 90+
- First Contentful Paint: <2s
- Time to Interactive: <3s
- Total Page Size: <500KB (with images optimized)

## 🛠️ Future Enhancements

- [ ] Video testimonial modal/lightbox
- [ ] Testimonial carousel auto-rotation
- [ ] Exit-intent popup
- [ ] Sticky CTA bar on scroll
- [ ] Live chat widget integration
- [ ] A/B testing framework
- [ ] Heatmap integration (Hotjar)

## 📄 License

Copyright © 2025 PainFree Protocol™. All Rights Reserved.

## 📞 Support

For questions or customization requests, contact the development team.

---

**Built with vanilla HTML, CSS, and JavaScript - no frameworks, no build step, just clean code.**
