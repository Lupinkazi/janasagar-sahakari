# Dashboard Migration Guide

## Quick Start

Replace your current dashboard implementation with the optimized version in 3 steps:

### Step 1: Install Dependencies (if needed)

```bash
# If using Tailwind CSS (recommended)
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest

# If you need Devanagari font
npm install @fontsource/noto-sans-devanagari
```

### Step 2: Update Configuration

#### A. Replace Tailwind Config

Replace your `tailwind.config.js` with `tailwind.config.optimized.js`:

```bash
cp tailwind.config.optimized.js tailwind.config.js
```

#### B. Add Global Styles

Import the dashboard styles in your main CSS or `_app.tsx`:

```tsx
// In _app.tsx or layout.tsx
import '@/styles/dashboard.css';
```

Or in your main CSS file:

```css
@import './dashboard.css';
```

### Step 3: Replace Dashboard Component

```tsx
// Before (your old dashboard)
import Dashboard from '@/components/old-dashboard';

// After (optimized dashboard)
import Dashboard from '@/components/dashboard-optimized';

export default function Page() {
  return (
    <Dashboard 
      userName="सदस्य नाम"
      stats={{
        totalMembers: 7,
        activeLoans: 93,
        totalSavings: "१४",
        pendingApprovals: 6
      }}
    />
  );
}
```

## Detailed Migration

### Font Setup

#### Option 1: Using Fontsource (Recommended)

```tsx
// In _app.tsx or layout.tsx
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-devanagari/500.css';
import '@fontsource/noto-sans-devanagari/600.css';
```

#### Option 2: Using Google Fonts

```html
<!-- In your HTML head -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap" rel="stylesheet">
```

### Component API

The optimized dashboard accepts these props:

```typescript
interface DashboardProps {
  // User name displayed in greeting (optional)
  userName?: string;
  
  // Dashboard statistics (required)
  stats: {
    totalMembers: number;      // Total number of members
    activeLoans: number;        // Number of active loans
    totalSavings: string;       // Total savings amount (formatted)
    pendingApprovals: number;   // Items waiting approval
  };
}
```

### Customizing Cards

To add or modify cards, edit the DashboardCard array in `dashboard-optimized.tsx`:

```tsx
<DashboardCard
  title="Your Title"           // Card heading
  value={yourValue}            // Main statistic
  subtitle="Your subtitle"     // Description
  icon={<YourIcon />}          // Icon component
  href="/your-link"            // Link destination (optional)
  color="cyan"                 // 'cyan' | 'orange' | 'white'
/>
```

### Styling Individual Cards

Cards support three color variants matching your DESIGN.md:

```tsx
// Cyan background (soft cyan surface)
<DashboardCard color="cyan" {...props} />

// Orange background (soft orange surface)
<DashboardCard color="orange" {...props} />

// White background with border (default)
<DashboardCard color="white" {...props} />
```

### Adding New Sections

Follow this pattern for new sections:

```tsx
<section aria-labelledby="section-heading-id">
  <h2 id="section-heading-id" className="text-heading-2 text-ink mb-6">
    Section Title
  </h2>
  
  {/* Section content */}
</section>
```

## Common Customizations

### Change Grid Layout

Modify the grid classes in the dashboard:

```tsx
// Current: 1 column mobile, 2 tablet, 4 desktop
className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"

// Example: 1 column mobile, 3 desktop
className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-3"
```

### Customize Colors

All colors are defined in `tailwind.config.optimized.js`. To change:

```js
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',      // Change primary brand color
      secondary: '#YOUR_COLOR',    // Change secondary brand color
      // ... other colors
    }
  }
}
```

### Add Loading State

```tsx
function DashboardWithLoading() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div role="status" aria-live="polite">
          <div className="loading-spinner h-12 w-12 border-4 border-primary border-t-transparent rounded-full" />
          <span className="sr-only">लोड हुँदैछ...</span>
        </div>
      </div>
    );
  }

  return <Dashboard userName="..." stats={stats} />;
}
```

### Add Error Boundary

```tsx
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error }) {
  return (
    <div role="alert" className="p-8 bg-error-soft rounded-lg">
      <h2 className="text-heading-2 text-error mb-4">
        त्रुटि भयो
      </h2>
      <p className="text-body text-ink-secondary">
        {error.message}
      </p>
    </div>
  );
}

<ErrorBoundary FallbackComponent={ErrorFallback}>
  <Dashboard {...props} />
</ErrorBoundary>
```

## Testing Checklist

After migration, test these:

### Keyboard Navigation
- [ ] Press Tab to navigate through all interactive elements
- [ ] Skip link appears and works (first Tab press)
- [ ] All cards are reachable
- [ ] All buttons are reachable
- [ ] Focus indicators are visible
- [ ] No keyboard traps

### Screen Reader
- [ ] Page title is announced
- [ ] Landmarks are properly announced
- [ ] Card values are announced with context
- [ ] Button labels are clear
- [ ] Skip link is announced

### Visual
- [ ] Cards display correctly on mobile
- [ ] Cards display correctly on tablet
- [ ] Cards display correctly on desktop
- [ ] Text is readable at 200% zoom
- [ ] Focus indicators are visible
- [ ] Colors match DESIGN.md

### Responsive
- [ ] Test on mobile (< 640px)
- [ ] Test on tablet (640-1024px)
- [ ] Test on desktop (> 1024px)
- [ ] Test at different zoom levels
- [ ] Test with browser DevTools responsive mode

## Troubleshooting

### Fonts not loading

**Problem:** Devanagari text looks wrong or uses fallback font

**Solution:**
1. Check font imports in your main file
2. Verify font files are accessible
3. Check browser console for font loading errors
4. Use fontsource package for reliability

### Colors don't match

**Problem:** Colors differ from DESIGN.md

**Solution:**
1. Verify you're using `tailwind.config.optimized.js`
2. Clear build cache: `rm -rf .next` or equivalent
3. Restart dev server
4. Check for conflicting global styles

### Cards not responsive

**Problem:** Cards don't resize on mobile

**Solution:**
1. Check container has no fixed width
2. Verify Tailwind responsive prefixes (sm:, lg:)
3. Check for conflicting CSS
4. Test in browser DevTools responsive mode

### Focus indicators not visible

**Problem:** Can't see focus outline when tabbing

**Solution:**
1. Check `dashboard.css` is imported
2. Verify no CSS is removing outlines
3. Check browser's default focus styles aren't disabled
4. Test with `:focus-visible` polyfill if needed

## Next Steps

1. **Test thoroughly** using the checklist above
2. **Gather feedback** from actual users
3. **Monitor accessibility** with axe-core or similar
4. **Measure performance** with Lighthouse
5. **Iterate** based on user needs

## Support

- Review `DASHBOARD_OPTIMIZATION.md` for detailed explanation
- Check `DESIGN.md` for design system reference
- Consult Modern Web Guidance for accessibility details
- Reference WCAG 2.1 for specific success criteria

## Rollback

If you need to rollback:

1. Restore your previous dashboard component
2. Restore previous tailwind config
3. Remove dashboard.css import
4. Restart dev server

Keep the optimized files for future reference.
