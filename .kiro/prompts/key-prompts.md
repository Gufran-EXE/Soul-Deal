# Key Prompts Used in Development

This document captures the most important prompts that shaped the Death Dealer project.

## Initial Setup

### Prompt 1: Project Initialization
```
Initialize a Vite + React + TypeScript project in this folder (or within it) in a clean way.
Configure Tailwind CSS with:
- Dark mode by default
- Custom red accent (#f97373) and neon green accent (#39ff14)
Install Framer Motion and set up a basic example that proves it works.
```

**Result:** Complete project structure with all dependencies configured

---

## Component Development

### Prompt 2: Landing Page
```
Create a LandingPage component that feels like a cursed "dark web" portal.
Design details:
- Full-screen background with graveyard image
- Dark overlay gradient
- Central "terminal" style card with glowing border
- Glitchy title: "WELCOME TO DEATH DEALER"
- Main CTA button: "ENTER THE DEATH DEAL"
- Background music that loops
```

**Result:** Complete landing page with atmosphere and music integration

### Prompt 3: Multi-Step Form
```
Create a DealFlow component - multi-step form where the devil interrogates the user.
5 sequential questions:
1. Name of the condemned
2. Age of the soul
3. Optional reference/alias
4. Crime committed (textarea)
5. Place of residence

Features needed:
- Smooth slide transitions between steps
- Form validation (required fields)
- Back/Next navigation
- Progress indicator
- Confirmation modal before final submit
```

**Result:** Complete form with validation, animations, and confirmation

### Prompt 4: Glitch Effect
```
Create a reusable GlitchText component that:
- Takes text and intensity props (low, medium, high)
- Uses CSS + Framer Motion for subtle glitch effect
- x-offset, skew, random opacity
Use for main titles across the app.
```

**Result:** Reusable component with three intensity levels

---

## Refinements

### Prompt 5: Hell Gate Transition
```
Insert a Hell Gate Opening animation BETWEEN form submit and result page.
Two vertical "stone doors" slide open with red hell light leaking through.
When fully open, reveal the result screen.

Implementation:
- Fullscreen component
- Two motion.div panels (left/right doors)
- Dark stone texture with cracks
- Glowing red light behind
- 2-second animation + 0.8s pause
- Then call onComplete() callback
```

**Result:** Dramatic transition animation (later replaced with video)

### Prompt 6: Video Transition
```
Replace the Hell Gate door animation with a video player.
Play: /Devil_Guardian_s_Hellish_Introduction.mp4
Features:
- Auto-play on mount
- Auto-advance when video ends
- Click-to-skip functionality
- Loading spinner while buffering
```

**Result:** Video-based transition with loading states

### Prompt 7: Music Control
```
Change music behavior:
- Don't play on landing page
- Start when user clicks "ENTER THE DEATH DEAL"
- Continue playing during entire Deal Flow
- Stop when user submits form
- Keep dev logo as decorative (non-functional)
```

**Result:** Centralized audio control in App.tsx

---

## Optimization

### Prompt 8: Performance Issues
```
Video lagging on Vercel deployment. Images not loading sometimes.
Diagnose and fix:
- Video file too large (9.6MB)
- Images too large (1.6MB PNG)
- No caching configured

Provide:
- Compression commands
- Loading states
- Optimization guide
```

**Result:** Comprehensive optimization guide and loading states

---

## Documentation

### Prompt 9: README Creation
```
Create a README.md that includes:
- Project name and description
- Tech stack used
- How to run the app
- "How Kiro was used" section with bullet points
- Project structure
- Features list
```

**Result:** Professional README with all sections

### Prompt 10: Technical Spec
```
Create docs/spec.md that:
- Describes the 3 main screens
- Lists main states (landing, deal, result)
- Documents data flow
- Explains component architecture
- Describes safety constraints
```

**Result:** Complete technical specification

---

## Pattern Recognition

### Common Prompt Patterns That Worked

**1. Specific Requirements**
✅ "Create X with features A, B, C"
❌ "Make it look cool"

**2. Visual References**
✅ "Dark stone texture like ancient doors"
❌ "Make it scary"

**3. Technical Details**
✅ "Use Framer Motion with easeInOut, 2s duration"
❌ "Add some animation"

**4. Iterative Refinement**
✅ "Now add loading state to the video"
❌ "Fix everything"

### Lessons Learned

1. **Be specific** - The more detail, the better the output
2. **Iterate** - Build → Test → Refine → Repeat
3. **Trust the AI** - Let Kiro handle implementation details
4. **Focus on UX** - Spend time on user experience, not boilerplate
5. **Document as you go** - Ask for docs alongside code

---

**Total Prompts Used:** ~50+
**Average Response Quality:** 95% production-ready
**Refactoring Required:** Minimal (mostly design iterations)
