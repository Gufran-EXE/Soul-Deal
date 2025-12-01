---
inclusion: always
---

# Death Dealer - Project Guidelines

## Project Context

Death Dealer is a Halloween horror web application that simulates making a fictional deal with the devil. This is an entertainment project for the Kiroween hackathon.

## Core Principles

### 1. Horror Aesthetic First
- Every design decision should enhance the dark, creepy atmosphere
- Use blood-red (#f97373), neon-green (#39ff14), and deep blacks
- Custom skull cursors throughout
- Glitch effects on titles and important text

### 2. Type Safety
- All components must use TypeScript
- Define clear interfaces for props
- No `any` types unless absolutely necessary

### 3. Performance
- Optimize all assets (images, videos, audio)
- Implement loading states for async operations
- Use lazy loading where appropriate

### 4. User Experience
- Smooth transitions between screens
- Clear feedback for user actions
- Skip functionality for long animations
- Keyboard shortcuts (Enter key support)

### 5. Fictional Nature
- Always emphasize this is fictional entertainment
- Include disclaimers on appropriate screens
- No real data collection or external API calls

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Component Structure

```
App.tsx (Orchestrator)
├── LandingPage.tsx
├── DealFlow.tsx
├── HellGateTransition.tsx
└── ResultScreen.tsx

Shared:
└── GlitchText.tsx
```

## Naming Conventions

- Components: PascalCase (e.g., `LandingPage.tsx`)
- Utilities: camelCase (e.g., `formatTime.ts`)
- CSS Variables: kebab-case (e.g., `--color-blood-red`)
- Files: Match component name

## Animation Guidelines

- Use Framer Motion for all animations
- Keep animations smooth (60fps target)
- Provide reduced motion alternatives
- Duration: 0.3s for quick, 1-2s for dramatic

## Code Style

- Use functional components with hooks
- Prefer composition over inheritance
- Keep components under 300 lines
- Extract reusable logic into custom hooks
- Comment complex logic and animations

## Testing Checklist

- [ ] Works on Chrome, Firefox, Safari
- [ ] Responsive on mobile and desktop
- [ ] All animations smooth
- [ ] No console errors
- [ ] Assets load correctly
- [ ] Music plays/stops as expected
- [ ] Form validation works
- [ ] localStorage persists data

## Deployment

- Build: `npm run build`
- Preview: `npm run preview`
- Deploy: Push to GitHub → Vercel auto-deploys

---

**Remember:** This is a horror experience. Every detail should contribute to the atmosphere of entering the underworld.
