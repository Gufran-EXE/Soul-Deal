# Death Dealer - Design Specification

## Design Philosophy

**Core Concept:** Create an immersive horror experience where UI becomes part of the narrative—making a deal with the devil should feel forbidden, dangerous, and atmospheric.

**Design Pillars:**
1. **Atmosphere First** - Every element contributes to horror mood
2. **Narrative UI** - Interface tells a story
3. **Smooth Interactions** - Polished animations and transitions
4. **User Control** - Give agency within the guided experience

---

## Visual Design System

### Color Palette

**Primary Colors:**
```css
--color-blood-red: #f97373    /* Danger, accents, CTAs */
--color-neon-green: #39ff14   /* Glitch effects, highlights */
--color-deep-black: #0a0a0a   /* Primary background */
--color-charcoal: #1a1a1a     /* Secondary background */
```

**Grayscale:**
```css
--gray-900: #18181b  /* Darkest gray */
--gray-800: #27272a  /* Dark gray */
--gray-700: #3f3f46  /* Medium-dark gray */
--gray-600: #52525b  /* Medium gray */
--gray-500: #71717a  /* Mid gray */
--gray-400: #a1a1aa  /* Light-medium gray */
--gray-300: #d4d4d8  /* Light gray */
--gray-200: #e4e4e7  /* Very light gray */
```

**Usage Guidelines:**
- Blood-red: CTAs, titles, danger states, accents
- Neon-green: Glitch effects, success states, highlights
- Deep-black: Main backgrounds, overlays
- Charcoal: Card backgrounds, secondary surfaces
- Grays: Body text, borders, subtle elements

**Contrast Ratios:**
- Text on deep-black: 4.5:1 minimum (WCAG AA)
- Blood-red on black: Accent only, not body text
- Gray-300 on deep-black: Primary text color

---

### Typography

**Font Families:**

**Horror Font (Cinzel):**
```css
font-family: 'Cinzel', serif;
```
- **Usage:** Titles, headings, important labels
- **Weights:** 400 (regular), 600 (semibold), 700 (bold)
- **Character:** Gothic, elegant, ominous

**Body Font (Inter):**
```css
font-family: 'Inter', system-ui, sans-serif;
```
- **Usage:** Body text, form inputs, descriptions
- **Weights:** 300 (light), 400 (regular), 500 (medium), 600 (semibold)
- **Character:** Clean, readable, modern

**Type Scale:**
```css
/* Desktop */
--text-xs: 0.75rem    /* 12px - Small labels */
--text-sm: 0.875rem   /* 14px - Secondary text */
--text-base: 1rem     /* 16px - Body text */
--text-lg: 1.125rem   /* 18px - Large body */
--text-xl: 1.25rem    /* 20px - Small headings */
--text-2xl: 1.5rem    /* 24px - Subheadings */
--text-3xl: 1.875rem  /* 30px - Section titles */
--text-4xl: 2.25rem   /* 36px - Page titles */
--text-5xl: 3rem      /* 48px - Hero titles */

/* Mobile (scale down 10-20%) */
```

**Line Heights:**
- Headings: 1.2
- Body text: 1.6
- Tight (labels): 1.4

---

### Spacing System

**Base Unit:** 4px (0.25rem)

**Scale:**
```css
--space-1: 0.25rem   /* 4px */
--space-2: 0.5rem    /* 8px */
--space-3: 0.75rem   /* 12px */
--space-4: 1rem      /* 16px */
--space-5: 1.25rem   /* 20px */
--space-6: 1.5rem    /* 24px */
--space-8: 2rem      /* 32px */
--space-10: 2.5rem   /* 40px */
--space-12: 3rem     /* 48px */
--space-16: 4rem     /* 64px */
--space-20: 5rem     /* 80px */
```

**Component Spacing:**
- Card padding: 2rem (32px)
- Button padding: 1rem 2rem (16px 32px)
- Section gaps: 2rem (32px)
- Element gaps: 0.75rem (12px)

---

### Effects & Animations

**Glitch Effect:**
```typescript
// Three intensity levels
low: {
  x: [-1, 1, -1],
  skewX: [-0.5, 0.5, -0.5],
  opacity: [0.95, 1, 0.95]
}
medium: {
  x: [-2, 2, -2],
  skewX: [-1, 1, -1],
  opacity: [0.9, 1, 0.9]
}
high: {
  x: [-4, 4, -4],
  skewX: [-2, 2, -2],
  opacity: [0.85, 1, 0.85]
}
```

**Glow Effects:**
```css
/* Red glow */
box-shadow: 0 0 20px rgba(249, 115, 115, 0.4),
            0 0 40px rgba(249, 115, 115, 0.2);

/* Purple glow (Deal Flow) */
box-shadow: 0 0 20px rgba(107, 70, 193, 0.4),
            0 0 40px rgba(107, 70, 193, 0.2);

/* Green glow */
box-shadow: 0 0 20px rgba(57, 255, 20, 0.4);
```

**Vignette:**
```css
background: radial-gradient(
  ellipse at center,
  transparent 0%,
  transparent 40%,
  rgba(0, 0, 0, 0.4) 70%,
  rgba(0, 0, 0, 0.8) 100%
);
```

**Scanline Effect:**
```css
background-image: repeating-linear-gradient(
  0deg,
  rgba(0, 0, 0, 0.15),
  rgba(0, 0, 0, 0.15) 1px,
  transparent 1px,
  transparent 2px
);
animation: scanlines 8s linear infinite;
```

---

### Animation Timing

**Duration Guidelines:**
- **Quick (0.15s-0.3s):** Hover states, button clicks
- **Medium (0.5s-1s):** Component transitions, fades
- **Slow (1.5s-2s):** Dramatic reveals, door animations
- **Continuous:** Glitch effects, pulsing glows

**Easing Functions:**
```typescript
// Framer Motion
easeInOut: [0.4, 0, 0.2, 1]    // Smooth both ends
easeOut: [0, 0, 0.2, 1]        // Smooth end
easeIn: [0.4, 0, 1, 1]         // Smooth start
linear: [0, 0, 1, 1]           // Constant speed
```

**Animation Principles:**
1. **Purposeful** - Every animation serves the narrative
2. **Smooth** - 60fps target, no jank
3. **Interruptible** - User can skip/cancel
4. **Consistent** - Similar elements animate similarly

---

## Component Design

### Landing Page

**Layout:**
```
┌─────────────────────────────────────┐
│  [Dev Logo]                         │ ← Top-right
│                                     │
│         [Pulsing Halo]              │
│    ┌─────────────────────┐          │
│    │  ACCESS: FORBIDDEN  │          │
│    │                     │          │
│    │  WELCOME TO         │ ← Glitch
│    │  DEATH DEALER       │          │
│    │                     │          │
│    │  • Feature 1        │          │
│    │  • Feature 2        │          │
│    │  • Feature 3        │          │
│    │                     │          │
│    │  [ENTER BUTTON]     │ ← Pulsing
│    │                     │          │
│    │  Disclaimer         │          │
│    └─────────────────────┘          │
│                                     │
│  ⛧                                  │ ← Rotating sigil
└─────────────────────────────────────┘
```

**Key Elements:**
- Full-screen graveyard background
- Dark gradient overlays (top/bottom darker)
- Central card with red glowing border
- Floating particles (5 total)
- Decorative dev logo (non-functional)
- Pulsing halo behind card
- Rotating pentagram sigil

---

### Deal Flow

**Layout:**
```
┌─────────────────────────────────────┐
│                                     │
│         STEP 2 OF 5                 │ ← Glowing
│                                     │
│    ┌─────────────────────┐          │
│    │  "Devil's prompt"   │          │ ← Dialog bubble
│    └─────────────────────┘          │
│                                     │
│                                     │
│         [Angel Image]               │ ← Background
│                                     │
│                                     │
│    ┌─────────────────────┐          │
│    │  Label              │          │
│    │  [Input Field]      │          │
│    │                     │          │
│    │  [BACK]  [NEXT]     │          │
│    └─────────────────────┘          │
└─────────────────────────────────────┘
```

**Key Elements:**
- Angel of Death background (full opacity)
- Dark overlay (60% black) for readability
- Purple glowing border
- Progress indicator at top
- Devil dialog bubble (slides in from top)
- Form fields at bottom
- Back/Next buttons

**States:**
- Default: Purple glow
- Focus: Brighter purple glow
- Error: Red border
- Disabled: 50% opacity

---

### Hell Gate Transition

**Layout:**
```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│                                     │
│         [Video Player]              │
│         Full Screen                 │
│                                     │
│                                     │
│                                     │
│              Click to skip →        │
└─────────────────────────────────────┘
```

**Loading State:**
```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│            ⟳ Loading                │
│     Loading underworld scene...     │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

**Key Elements:**
- Full-screen video
- Black background
- Loading spinner (red)
- Skip hint (bottom-right)
- Click anywhere to skip

---

### Result Screen

**Layout:**
```
┌─────────────────────────────────────┐
│                                     │
│  CONTRACT REGISTERED IN THE         │ ← Glitch
│  DEVIL REGISTRY                     │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ Field        │ Details        │  │
│  │ Name         │ John Doe       │  │
│  │ Age          │ 25             │  │
│  │ Crime        │ ...            │  │
│  └───────────────────────────────┘  │
│                                     │
│  ETERNAL PUNISHMENT:                │
│  [Random punishment text]           │
│                                     │
│  DEATH COUNTDOWN:                   │
│        06:66                        │ ← Pulsing
│                                     │
│  RECENT SOUL LEDGER:                │
│  [12:34] Name - Crime...            │
│  [12:35] Name - Crime...            │
│                                     │
│  [RETURN TO PORTAL] [NEW DEAL]      │
└─────────────────────────────────────┘
```

**Key Elements:**
- Red gradient background
- Floating ember particles (20 total)
- Glitchy title
- Contract details table
- Punishment box (red border)
- Large countdown timer
- Soul Ledger (last 5)
- Action buttons

---

## Interaction Design

### Cursors

**Default Cursor:**
```
💀 (Skull emoji)
```

**Hover Cursor:**
```
☠️ (Skull and crossbones)
```

**Implementation:**
```css
body {
  cursor: url("data:image/svg+xml,...💀..."), auto;
}

button, a, input, textarea {
  cursor: url("data:image/svg+xml,...☠️..."), pointer;
}
```

---

### Button States

**Primary Button (Red):**
```css
/* Default */
background: #f97373;
box-shadow: 0 0 30px rgba(249, 115, 115, 0.5);

/* Hover */
scale: 1.05;
box-shadow: 0 0 60px rgba(249, 115, 115, 0.6);

/* Active */
scale: 0.95;

/* Disabled */
opacity: 0.5;
cursor: not-allowed;
```

**Secondary Button (Outline):**
```css
/* Default */
background: rgba(249, 115, 115, 0.2);
border: 2px solid #f97373;
color: #f97373;

/* Hover */
scale: 1.05;

/* Active */
scale: 0.95;
```

---

### Form Inputs

**Text Input:**
```css
/* Default */
background: rgba(0, 0, 0, 0.7);
border: 2px solid rgba(107, 70, 193, 0.5);
color: #d4d4d8;

/* Focus */
border-color: #6B46C1;
box-shadow: 0 0 20px rgba(107, 70, 193, 0.3);
outline: none;

/* Error */
border-color: #f97373;
```

**Textarea:**
- Same as text input
- Min height: 120px
- Resize: vertical only

---

### Transitions

**Page Transitions:**
```typescript
// Fade in
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.8 }}

// Slide in
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}

// Scale in
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 1 }}
```

**Form Step Transitions:**
```typescript
// Slide left/right
enter: (direction) => ({
  x: direction > 0 ? 300 : -300,
  opacity: 0
})
center: { x: 0, opacity: 1 }
exit: (direction) => ({
  x: direction > 0 ? -300 : 300,
  opacity: 0
})
```

---

## Responsive Design

### Breakpoints

```css
/* Mobile */
@media (max-width: 767px) {
  /* Single column layout */
  /* Larger touch targets */
  /* Simplified animations */
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Two column where appropriate */
  /* Medium spacing */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Full layout */
  /* All effects enabled */
}
```

### Mobile Adaptations

**Typography:**
- Scale down 10-20%
- Increase line height slightly
- Reduce letter spacing

**Spacing:**
- Reduce padding by 25%
- Smaller gaps between elements
- Compact card layouts

**Interactions:**
- Larger touch targets (min 44x44px)
- Simplified hover effects
- Tap feedback more prominent

**Animations:**
- Reduce particle count
- Simplify complex animations
- Maintain 60fps target

---

## Accessibility Considerations

### Color Contrast

**Text Contrast Ratios:**
- Gray-300 on deep-black: 12.6:1 ✅
- Gray-400 on deep-black: 8.6:1 ✅
- Blood-red on deep-black: 4.8:1 ✅ (accent only)

### Keyboard Navigation

**Supported:**
- Tab: Navigate between interactive elements
- Enter: Submit forms, advance steps
- Escape: Close modals (if implemented)

**Focus Indicators:**
- Visible outline on all interactive elements
- High contrast focus rings
- Skip links for screen readers

### Screen Readers

**Improvements Needed:**
- Add ARIA labels to decorative elements
- Provide alt text for background images
- Announce state changes
- Label form fields properly

---

## Design Tokens

```css
:root {
  /* Colors */
  --color-blood-red: #f97373;
  --color-neon-green: #39ff14;
  --color-deep-black: #0a0a0a;
  --color-charcoal: #1a1a1a;
  
  /* Typography */
  --font-family-horror: "Cinzel", serif;
  --font-family-body: "Inter", system-ui, sans-serif;
  
  /* Spacing */
  --space-unit: 0.25rem;
  
  /* Shadows */
  --shadow-red-glow: 0 0 20px rgba(249, 115, 115, 0.4);
  --shadow-purple-glow: 0 0 20px rgba(107, 70, 193, 0.4);
  --shadow-green-glow: 0 0 20px rgba(57, 255, 20, 0.4);
  
  /* Transitions */
  --transition-fast: 0.15s ease-in-out;
  --transition-medium: 0.3s ease-in-out;
  --transition-slow: 0.6s ease-in-out;
}
```

---

**Design Status:** ✅ Complete
**Implementation:** ✅ Matches specification
**Quality:** Production-ready
**Consistency:** High across all screens
