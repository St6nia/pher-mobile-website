# Projects Carousel on Contact Page - Implementation Summary

## Overview

A beautiful, elegant carousel featuring project showcase has been added to the `/contato` page's hero section, positioned horizontally alongside the "Vamos conversar sobre o seu projeto" heading.

## Features Implemented

### 🎨 Design

- **Elegant and clean design** maintaining the project's existing design language
- **Responsive layout** that adapts from mobile to desktop (using Tailwind grid system)
- **Smooth animations** with Framer Motion for fade-ins and transitions
- **Dark theme** consistent with the brand (brand-ink, brand-bone, brand-cyan colors)

### 🎠 Carousel Functionality

1. **Auto-rotation**: Slides automatically change every 5 seconds
2. **Manual controls**:
   - Previous/Next buttons with hover effects
   - Dot indicators that show current position and allow clicking to jump to slides
3. **Interactive elements**:
   - Pauses autoplay on mouse hover
   - Resumes autoplay when mouse leaves
   - Smooth fade transitions between slides
   - Counter showing current slide position (e.g., "01/05")

### 📱 Project Information Display

Each carousel slide shows:

- Project image with zoom effect on transitions
- Category badge (top-left)
- Project title
- Client name and location
- Year/date (top-right)
- Gradient overlay for text readability

### 🎯 Responsive Design

- **Mobile** (< 768px): Compact carousel with adjusted spacing
- **Tablet** (768px - 1024px): Medium-sized carousel
- **Desktop** (1024px+): Full-sized carousel at 6-column grid placement
- All elements scale appropriately on different screen sizes

## File Structure

```
src/
├── lib/
│   └── projects.ts                    # Shared projects data (NEW)
├── components/
│   ├── ProjectsCarousel.tsx           # Carousel component (NEW)
│   ├── Contato.tsx                    # Contact page (UPDATED)
│   └── Projetos.tsx                   # Home page projects (UPDATED)
```

## Key Files

### 1. `src/lib/projects.ts` (NEW)

- Central location for project data
- Shared between home page and contact page
- Ensures consistency across the application
- Easy to update project information in one place

### 2. `src/components/ProjectsCarousel.tsx` (NEW)

- Standalone carousel component
- Fully featured with auto-rotate, manual controls, and indicators
- Uses Framer Motion for smooth animations
- Maintains elegant design patterns from the rest of the site

**Key Features:**

- Auto-rotation (5-second interval)
- Manual navigation with prev/next buttons
- Dot indicators for position awareness and quick navigation
- Pause autoplay on hover, resume on leave
- Smooth fade transitions for images and text
- Responsive aspect ratios (3:4 on mobile, 4:5 on larger screens)

### 3. `src/components/Contato.tsx` (UPDATED)

- Hero section now has a 2-column grid layout
- Left column (6 cols): Text content
- Right column (6 cols): ProjectsCarousel component
- Stack vertically on mobile, side-by-side on desktop

### 4. `src/components/Projetos.tsx` (UPDATED)

- Now imports from `src/lib/projects.ts` instead of local imports
- Eliminates duplicate project data
- Maintains exact same visual appearance

## Design Pattern Alignment

The carousel maintains the project's elegant aesthetic:

- ✅ Uses brand colors: brand-ink, brand-bone, brand-cyan
- ✅ Consistent typography with font-display and font-sans
- ✅ Smooth Framer Motion animations with custom easing [0.22, 1, 0.36, 1]
- ✅ Subtle gradient overlays for depth
- ✅ Clean, minimal UI with no unnecessary elements
- ✅ Excellent contrast for readability
- ✅ Responsive design following Tailwind breakpoints

## Technical Details

### Animation Easing

Uses the custom ease function: `[0.22, 1, 0.36, 1]` for all transitions, matching the site's existing animation style

### State Management

- Uses React `useState` for carousel state
- Auto-rotation managed with `useRef` and `useEffect`
- Auto-play pauses on user interaction, resumes when mouse leaves

### Performance

- Images use `loading="lazy"` for better performance
- Smooth CSS transitions instead of heavy JavaScript
- Efficient state updates to avoid unnecessary re-renders

## Usage

### Adding to Any Page

```tsx
import { ProjectsCarousel } from "@/components/ProjectsCarousel";

export function MyComponent() {
  return (
    <div>
      <ProjectsCarousel />
    </div>
  );
}
```

### Updating Project Data

All projects are centralized in `src/lib/projects.ts`. Simply update the data there:

```typescript
export const projects: Project[] = [
  {
    img: require("@/assets/image.jpg"),
    title: "Project Name",
    client: "Client Name",
    location: "City, State",
    year: "2026",
    category: "Category",
  },
  // ...
];
```

## Responsive Behavior

| Breakpoint              | Carousel Width | Aspect Ratio | Grid Columns                   |
| ----------------------- | -------------- | ------------ | ------------------------------ |
| Mobile (< 640px)        | Full width     | 3:4          | Stack (col-span-12)            |
| Tablet (640px - 1024px) | Full width     | 3:4          | Stack (col-span-12)            |
| Desktop (1024px+)       | 50%            | 4:5          | Side-by-side (col-span-6 each) |

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Uses CSS Grid, CSS Flexbox, and CSS Transitions
- Framer Motion for advanced animations

## Performance Metrics

- **Images**: Lazy loaded
- **Animations**: GPU-accelerated (using Framer Motion)
- **Bundle size**: Minimal (reuses existing dependencies)
- **Load time**: No additional assets needed beyond project images

## Next Steps (Optional Enhancements)

1. **Add touch/swipe support** for mobile carousel navigation
2. **Add keyboard navigation** (arrow keys) for accessibility
3. **Add video support** for project showcase instead of just images
4. **Add project filtering** (by category or year)
5. **Add lightbox/modal** for full-screen project viewing
6. **Add sound effects** (optional, for interaction feedback)

## Testing Checklist

- ✅ Carousel displays correctly on all screen sizes
- ✅ Auto-rotation works (5-second intervals)
- ✅ Manual navigation (prev/next buttons) works
- ✅ Dot indicators respond to clicks
- ✅ Autoplay pauses on hover
- ✅ Autoplay resumes when mouse leaves
- ✅ Animations are smooth and performant
- ✅ Text is readable on all backgrounds
- ✅ Images load properly
- ✅ No console errors

## Support & Customization

### Color Customization

Edit the color values in `ProjectsCarousel.tsx`:

- `bg-brand-cyan` - Primary accent color
- `text-brand-bone` - Text color
- `text-brand-ink` - Background color

### Animation Speed

Change the carousel rotation interval (currently 5000ms):

```tsx
autoplayTimeoutRef.current = setTimeout(() => {
  setCurrentIndex((prev) => (prev + 1) % projects.length);
}, 5000); // Change this value
```

### Aspect Ratio

Modify the aspect ratio classes:

```tsx
// Current mobile: 3:4, desktop: 4:5
className = "aspect-[3/4] sm:aspect-[4/5]";
```

---

**Status**: ✅ Complete and Ready to Use
**Last Updated**: 2026-06-01
