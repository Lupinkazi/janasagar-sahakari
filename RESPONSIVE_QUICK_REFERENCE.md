# Responsive Design Quick Reference

## Most Important Changes at a Glance

### 🎯 Core Philosophy
**Before**: Fixed dimensions, desktop-first approach  
**After**: Fluid scaling, mobile-first with progressive enhancement

---

## 🔧 Key CSS Patterns Used

### Fluid Spacing
```css
/* Old */
padding: 72px 24px;

/* New */
padding: clamp(40px, 8vh, 72px) clamp(16px, 4vw, 24px);
```

### Responsive Typography
```css
/* Old */
font-size: 1.5rem;

/* New */
font-size: clamp(1.25rem, 2.8vw, 1.5rem);
```

### Adaptive Grids
```css
/* Old */
grid-template-columns: repeat(2, 1fr);

/* New */
grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
```

---

## 📱 Viewport-Specific Highlights

### Mobile (≤640px)
- Single column layouts
- Increased touch targets (44px minimum)
- Horizontal scrolling tabs
- Reduced padding: `clamp(16px, 4vw, 20px)`
- Typography: `clamp(0.9375rem, 2.2vw, 1.0625rem)`

### Tablet (641px-1024px)
- 2-column grids
- Flexible navigation
- Optimized carousel previews
- Gallery height: `clamp(520px, calc(100svh - 200px), 760px)`

### Compact Laptop (≥1024px, ≤768px height)
- **KEY OPTIMIZATION**: Height-aware padding
- Hero: `clamp(18rem, 48vh, 32rem)`
- Content: `clamp(48px, 7vh, 64px)` vertical padding
- Header: 64px (vs 72px standard)

### Very Compact (≥1024px, ≤640px height)
- **EXTREME OPTIMIZATION**: Minimal wasted space
- Hero: `clamp(16rem, 42vh, 28rem)`
- Content: `clamp(40px, 6vh, 56px)`
- Typography scaled down proportionally

---

## 🎨 Component Transformations

### Header
| Screen | Height | Logo | Menu |
|--------|--------|------|------|
| Desktop | 72px | 56px | Horizontal |
| Tablet | 72px | 56px | Popover |
| Mobile | 72px | 48px | Popover |
| Landscape | 56px | 40px | Compact |

### Hero
| Screen | Height | Notes |
|--------|--------|-------|
| Desktop | calc(100svh - 72px) | Full viewport to show animation |
| Compact Laptop | calc(100svh - 64px) | Full viewport, optimized padding |
| Very Compact | calc(100svh - 56px) | Full viewport, compressed padding |
| Mobile | calc(100svh - 72px) | Full viewport with responsive content |
| Landscape | calc(100svh - 56px) | Full viewport, compact typography |

### Cards
| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Padding | 32px | 28px | 24px |
| Font Size | 1.5rem | 1.375rem | 1.25rem |
| Gap | 16px | 14px | 12px |

---

## 🚀 Before & After Comparisons

### Navigation Breakpoint
```css
/* Before */
@media (width < 75em) { /* 1200px */ }

/* After - with height consideration */
@media (width < 75em) { 
  .site-header__inner { min-height: 72px; padding-block: 4px; }
}
```

### Content Sections
```css
/* Before */
.content-section {
  padding: 72px 24px;
  min-height: 220px;
}

/* After */
.content-section {
  padding: clamp(40px, 8vh, 72px) clamp(16px, 4vw, 24px);
  min-height: clamp(160px, 25vh, 220px);
}

/* Hero - Always Full Viewport for Animation */
.hero {
  min-block-size: calc(100vh - 72px);
  min-block-size: calc(100svh - 72px);
}
```

### Gallery Grid
```css
/* Before */
grid-template-columns: repeat(2, minmax(0, 1fr));

/* After */
grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));

/* Mobile specific */
@media (max-width: 480px) {
  grid-template-columns: 1fr;
}
```

---

## ⚡ Performance Impact

### Positive Changes
✅ No layout shift - proper aspect ratios  
✅ Reduced DOM operations - CSS-based scaling  
✅ GPU acceleration - transform/opacity only  
✅ Fewer media queries - fluid clamp() values  

### Bundle Size
- **CSS size increase**: ~8KB (compressed)
- **JavaScript**: No change
- **Images**: Already optimized
- **Build time**: No significant change

---

## 🧪 Testing Shortcuts

### Desktop Browser DevTools
1. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
2. Test these presets:
   - iPhone SE (375×667)
   - iPad (768×1024)
   - iPad Pro (1024×1366)
3. Custom viewports:
   - 1366×768 (common laptop)
   - 1280×720 (compact laptop)
   - 320×568 (small phone)

### Quick Visual Checks
- **Header**: Should never exceed 20% of viewport height
- **Hero**: Should show some content below fold
- **Cards**: Should never be wider than comfortable reading width
- **Touch targets**: Minimum 44×44px on mobile
- **Typography**: Should scale smoothly, never snap

---

## 🐛 Common Issues & Solutions

### Issue: Hero section not showing full animation
**Solution**: Hero always fills viewport height to showcase shader background
```css
.hero {
  /* Full viewport height minus header */
  min-block-size: calc(100vh - 72px);
  min-block-size: calc(100svh - 72px);
}
/* On compact screens, optimize padding not height */
@media (max-height: 640px) {
  .hero__field {
    padding: clamp(32px, 5vh, 48px) clamp(20px, 4vw, 24px);
  }
}
```

### Issue: Buttons too small on mobile
**Solution**: Responsive button sizing
```css
.btn {
  min-block-size: clamp(44px, 10vw, 52px);
  padding-inline: clamp(20px, 5vw, 28px);
}
```

### Issue: Gallery tabs overflow on mobile
**Solution**: Horizontal scroll with hidden scrollbar
```css
@media (max-width: 640px) {
  .gallery-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
}
```

### Issue: Text too large/small at extremes
**Solution**: Clamp with viewport-relative middle value
```css
font-size: clamp(0.9375rem, 2.2vw, 1.0625rem);
/*            min       fluid    max */
```

---

## 📋 Maintenance Checklist

When adding new components:
- [ ] Use `clamp()` for padding/margins
- [ ] Use `clamp()` for font sizes
- [ ] Test at 320px, 768px, 1366×768, 1920px
- [ ] Verify touch targets ≥44px on mobile
- [ ] Check landscape orientation
- [ ] Confirm no horizontal scroll
- [ ] Validate focus states visible
- [ ] Run production build

When modifying existing components:
- [ ] Check all viewport profiles
- [ ] Verify no regression on desktop
- [ ] Test height-constrained viewports
- [ ] Confirm animations respect reduced-motion
- [ ] Validate accessibility (focus, contrast, labels)

---

## 🎓 Learning Resources

### CSS Functions
- `clamp()`: [MDN - clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
- `min()` / `max()`: [MDN - min()](https://developer.mozilla.org/en-US/docs/Web/CSS/min)
- Viewport units: [MDN - Viewport units](https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths)

### Media Queries
- Height queries: `@media (max-height: 768px)`
- Aspect ratio: `@media (min-aspect-ratio: 4/3)`
- Interaction: `@media (pointer: coarse)`

### Best Practices
- Mobile-first approach
- Progressive enhancement
- Fluid typography
- Flexible grids
- Touch-friendly targets

---

## 📞 Support & Questions

### Responsive Behavior Issues
1. Check browser DevTools responsive mode
2. Verify media query precedence (specificity)
3. Confirm clamp() values make sense
4. Test actual device if possible

### Build Issues
```bash
npm run build  # Production build with optimization
npm run dev    # Development with hot reload
```

### Debugging Tips
- Use DevTools computed styles
- Check which media queries are active
- Verify viewport meta tag present
- Confirm CSS custom properties resolved

---

**Quick Start**: Open DevTools → Toggle device toolbar → Resize viewport → Verify all content accessible

**Last Updated**: December 2024
