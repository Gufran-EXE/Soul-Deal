# Death Dealer - Architecture Specification

## System Overview

**Architecture Pattern:** Component-Based Single Page Application (SPA)
**State Management:** React Hooks (useState, useRef, useEffect)
**Routing:** View-based state (no React Router)
**Data Flow:** Unidirectional (top-down)

---

## Application Architecture

### High-Level Structure

```
┌─────────────────────────────────────────┐
│           Browser (Client)              │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │         App.tsx                   │  │
│  │  (Orchestrator & State Manager)   │  │
│  │                                   │  │
│  │  - View State Management          │  │
│  │  - Audio Control                  │  │
│  │  - Data Flow Coordination         │  │
│  └───────────────────────────────────┘  │
│           │         │         │         │
│           ▼         ▼         ▼         │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Landing │ │ DealFlow │ │  Result  │ │
│  │  Page   │ │          │ │  Screen  │ │
│  └─────────┘ └──────────┘ └──────────┘ │
│                    │                    │
│                    ▼                    │
│           ┌──────────────┐              │
│           │ HellGate     │              │
│           │ Transition   │              │
│           └──────────────┘              │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │      Shared Components            │  │
│  │      - GlitchText                 │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │      Browser APIs                 │  │
│  │      - localStorage               │  │
│  │      - Web Audio API              │  │
│  │      - HTML5 Video API            │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## Component Architecture

### Component Hierarchy

```
App (Root)
├── Audio Element (centralized)
├── LandingPage
│   ├── Background Image
│   ├── Gradient Overlays
│   ├── Decorative Logo
│   ├── Floating Sigil
│   ├── Pulsing Halo
│   ├── Central Card
│   │   ├── Access Level Tag
│   │   ├── GlitchText (Title)
│   │   ├── Subtitle
│   │   ├── Feature List
│   │   ├── CTA Button
│   │   └── Disclaimer
│   └── Floating Particles (5x)
│
├── DealFlow
│   ├── Background Image (Angel)
│   ├── Dark Overlay
│   ├── Progress Indicator
│   ├── Step Container
│   │   ├── Devil Dialog Bubble
│   │   ├── Form Label
│   │   ├── Input Field (text/textarea)
│   │   └── Navigation Buttons
│   │       ├── Back Button
│   │       └── Next/Submit Button
│   └── Confirmation Modal
│       ├── Warning Icon
│       ├── Message
│       └── Action Buttons
│
├── HellGateTransition
│   ├── Video Element
│   ├── Loading Spinner
│   └── Skip Hint
│
└── ResultScreen
    ├── Background Gradient
    ├── Floating Embers (20x)
    ├── Contract Card
    │   ├── GlitchText (Title)
    │   ├── Details Table
    │   ├── Punishment Box
    │   ├── Countdown Timer
    │   ├── Soul Ledger
    │   │   └── Ledger Entries (5x)
    │   └── Action Buttons
    │       ├── Return to Portal
    │       └── View Another Deal
    └── Disclaimer

Shared:
└── GlitchText
    └── Animated Span
```

---

## Data Flow

### State Management

**App-Level State:**
```typescript
// View management
const [view, setView] = useState<View>('landing')
type View = 'landing' | 'deal' | 'gate' | 'result'

// Data storage
const [dealData, setDealData] = useState<DealData | null>(null)

// Audio control
const audioRef = useRef<HTMLAudioElement>(null)
```

**Component-Level State:**
```typescript
// DealFlow
const [currentStep, setCurrentStep] = useState(0)
const [direction, setDirection] = useState(1)
const [showConfirmation, setShowConfirmation] = useState(false)
const [formData, setFormData] = useState<DealData>({...})

// ResultScreen
const [timeLeft, setTimeLeft] = useState(426)
const [isExecuted, setIsExecuted] = useState(false)
const [ledger, setLedger] = useState<LedgerEntry[]>([])

// HellGateTransition
const [isLoading, setIsLoading] = useState(true)
const videoRef = useRef<HTMLVideoElement>(null)
```

### Data Flow Diagram

```
User Action → Component Handler → State Update → Re-render
     │              │                  │             │
     │              │                  │             ▼
     │              │                  │        UI Updates
     │              │                  │
     │              │                  ▼
     │              │         Parent Callback (if needed)
     │              │                  │
     │              ▼                  ▼
     │         Local State      App-Level State
     │              │                  │
     │              ▼                  ▼
     │         Component         View Change
     │         Re-render         Component Switch
     │
     ▼
Browser API (localStorage, Audio, Video)
```

---

## State Transitions

### View State Machine

```
┌─────────┐
│ landing │ ──────────────────────┐
└─────────┘                       │
     │                            │
     │ onEnter()                  │
     │ (Start Music)              │
     ▼                            │
┌─────────┐                       │
│  deal   │                       │
└─────────┘                       │
     │                            │
     │ onComplete()               │
     │ (Stop Music)               │
     ▼                            │
┌─────────┐                       │
│  gate   │                       │
└─────────┘                       │
     │                            │
     │ onComplete()               │
     │ (Auto after video)         │
     ▼                            │
┌─────────┐                       │
│ result  │                       │
└─────────┘                       │
     │                            │
     │ onReturnHome()             │
     └────────────────────────────┘
     │
     │ onNewDeal()
     │
     ▼
┌─────────┐
│  deal   │
└─────────┘
```

### Form Step State Machine

```
Step 1 ──Next──> Step 2 ──Next──> Step 3 ──Next──> Step 4 ──Next──> Step 5
  │                │                │                │                │
  │                │                │                │                │
  └──────Back──────┴──────Back─────┴──────Back─────┴──────Back──────┘
                                                                      │
                                                                      │ Submit
                                                                      ▼
                                                              Confirmation Modal
                                                                      │
                                                        ┌─────────────┴─────────────┐
                                                        │                           │
                                                    Cancel                      Proceed
                                                        │                           │
                                                        ▼                           ▼
                                                    Stay on Step 5            Complete Form
```

---

## Component Interfaces

### Type Definitions

```typescript
// Core data structure
interface DealData {
  name: string
  age: string
  reference: string
  crime: string
  place: string
}

// View types
type View = 'landing' | 'deal' | 'gate' | 'result'

// Component props
interface LandingPageProps {
  onEnter: () => void
}

interface DealFlowProps {
  onComplete: (data: DealData) => void
}

interface HellGateTransitionProps {
  onComplete: () => void
}

interface ResultScreenProps {
  dealData: DealData
  onReturnHome: () => void
  onNewDeal: () => void
}

interface GlitchTextProps {
  children: string
  intensity?: 'low' | 'medium' | 'high'
  className?: string
  style?: React.CSSProperties
}

// Soul Ledger
interface LedgerEntry {
  timestamp: string
  name: string
  crime: string
}

// Form step configuration
interface StepConfig {
  id: keyof DealData
  label: string
  placeholder: string
  prompt: string
  type: 'text' | 'textarea'
  required: boolean
}
```

---

## Module Organization

### File Structure

```
death-dealer/
├── public/
│   ├── dev.png                                    # Logo
│   ├── the_conjuring.mp3                          # Music
│   ├── pngtree-misty-graveyard...webp            # Landing BG
│   ├── 15408-dark-angel...jpg                    # Deal Flow BG
│   └── Hell_Gate_Opens...mp4                     # Transition video
│
├── src/
│   ├── components/
│   │   ├── LandingPage.tsx                       # Entry portal
│   │   ├── DealFlow.tsx                          # Multi-step form
│   │   ├── HellGateTransition.tsx                # Video transition
│   │   ├── ResultScreen.tsx                      # Final contract
│   │   └── GlitchText.tsx                        # Reusable effect
│   │
│   ├── App.tsx                                   # Root orchestrator
│   ├── main.tsx                                  # Entry point
│   └── index.css                                 # Global styles
│
├── docs/
│   └── spec.md                                   # Technical spec
│
├── .kiro/
│   ├── README.md
│   ├── steering/
│   ├── prompts/
│   ├── features/
│   ├── sessions/
│   ├── learnings/
│   └── specs/                                    # This folder
│
├── tailwind.config.js                            # Tailwind config
├── vite.config.ts                                # Build config
├── tsconfig.json                                 # TypeScript config
├── package.json                                  # Dependencies
└── README.md                                     # Project docs
```

---

## Data Persistence

### localStorage Schema

**Key:** `soulLedger`

**Value Structure:**
```typescript
LedgerEntry[] = [
  {
    timestamp: "5:30:45 PM",
    name: "John Doe",
    crime: "Submits assignments at 11:59:59 PM..."
  },
  // ... up to 5 entries
]
```

**Operations:**
```typescript
// Read
const savedLedger = localStorage.getItem('soulLedger')
const ledger: LedgerEntry[] = savedLedger ? JSON.parse(savedLedger) : []

// Write
const newEntry: LedgerEntry = {
  timestamp: new Date().toLocaleTimeString(),
  name: dealData.name,
  crime: dealData.crime.substring(0, 50) + '...'
}
const updatedLedger = [newEntry, ...ledger].slice(0, 5)
localStorage.setItem('soulLedger', JSON.stringify(updatedLedger))

// Clear (if needed)
localStorage.removeItem('soulLedger')
```

---

## Audio Management

### Centralized Control

**Location:** App.tsx

**Implementation:**
```typescript
const audioRef = useRef<HTMLAudioElement>(null)

// Start music
const handleEnterDeal = () => {
  if (audioRef.current) {
    audioRef.current.volume = 0.5
    audioRef.current.play().catch(err => {
      console.log('Audio play failed:', err.message)
    })
  }
  setView('deal')
}

// Stop music
const handleDealComplete = (data: DealData) => {
  if (audioRef.current) {
    audioRef.current.pause()
    audioRef.current.currentTime = 0
  }
  setDealData(data)
  setView('gate')
}
```

**Audio Element:**
```tsx
<audio 
  ref={audioRef}
  src="/the_conjuring.mp3"
  loop 
  preload="auto"
/>
```

---

## Video Management

### Video Player

**Location:** HellGateTransition.tsx

**Implementation:**
```typescript
const videoRef = useRef<HTMLVideoElement>(null)
const [isLoading, setIsLoading] = useState(true)

// Auto-play on mount
useEffect(() => {
  if (videoRef.current) {
    videoRef.current.play().catch(err => {
      console.log('Video autoplay failed:', err)
      setTimeout(onComplete, 3000) // Fallback
    })
  }
}, [onComplete])

// Handle video end
const handleVideoEnd = () => {
  onComplete()
}

// Handle loading
const handleCanPlay = () => {
  setIsLoading(false)
}
```

**Video Element:**
```tsx
<video
  ref={videoRef}
  className="w-full h-full object-cover"
  onEnded={handleVideoEnd}
  onCanPlay={handleCanPlay}
  playsInline
  preload="auto"
  muted={false}
>
  <source src="/Hell_Gate_Opens_Demon_Declares_Curse.mp4" type="video/mp4" />
</video>
```

---

## Animation System

### Framer Motion Integration

**Variants Pattern:**
```typescript
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0
  })
}

<AnimatePresence mode="wait" custom={direction}>
  <motion.div
    key={currentStep}
    custom={direction}
    variants={slideVariants}
    initial="enter"
    animate="center"
    exit="exit"
  >
    {/* Content */}
  </motion.div>
</AnimatePresence>
```

**Direct Animation:**
```typescript
<motion.div
  animate={{
    y: [0, -10, 0],
    opacity: [0.7, 1, 0.7]
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut"
  }}
>
  {/* Content */}
</motion.div>
```

---

## Error Handling

### Strategy

**Audio Errors:**
```typescript
audioRef.current.play().catch(err => {
  console.log('Audio play failed:', err.message)
  // Graceful degradation - continue without music
})
```

**Video Errors:**
```typescript
videoRef.current.play().catch(err => {
  console.log('Video autoplay failed:', err)
  // Fallback: Auto-complete after 3 seconds
  setTimeout(onComplete, 3000)
})
```

**localStorage Errors:**
```typescript
try {
  const savedLedger = localStorage.getItem('soulLedger')
  const ledger = savedLedger ? JSON.parse(savedLedger) : []
} catch (err) {
  console.error('localStorage error:', err)
  // Fallback: Empty ledger
  const ledger = []
}
```

---

## Performance Optimization

### Code Splitting

**Vite Configuration:**
```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'framer-motion': ['framer-motion'],
          'react-vendor': ['react', 'react-dom']
        }
      }
    }
  }
})
```

### Asset Optimization

**Images:**
- Compressed to < 500KB
- WebP format where possible
- Lazy loading for non-critical images

**Video:**
- Compressed to < 3MB
- H.264 codec for compatibility
- `preload="auto"` for faster start
- `-movflags +faststart` for streaming

**Audio:**
- Compressed to < 500KB
- MP3 format
- `preload="auto"`

### React Optimization

**Memoization:**
```typescript
// Not needed for this project (small component tree)
// But could use:
const MemoizedComponent = React.memo(Component)
```

**useCallback:**
```typescript
// For stable function references
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies])
```

---

## Build & Deployment

### Build Process

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

### Build Output

```
dist/
├── index.html                    # Entry HTML
├── assets/
│   ├── index-[hash].js          # Main bundle
│   ├── framer-motion-[hash].js  # Vendor chunk
│   ├── react-vendor-[hash].js   # React chunk
│   └── index-[hash].css         # Styles
└── [public files]               # Static assets
```

### Deployment (Vercel)

**Configuration:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**Process:**
1. Push to GitHub
2. Vercel detects changes
3. Runs build command
4. Deploys to CDN
5. Invalidates cache
6. Live in ~30 seconds

---

## Security Considerations

### Data Privacy

- ✅ No external API calls
- ✅ No data sent to servers
- ✅ All data stored locally (localStorage)
- ✅ No tracking or analytics
- ✅ No cookies

### Content Security

- ✅ All assets served from same origin
- ✅ No inline scripts (CSP compatible)
- ✅ No eval() or dangerous patterns
- ✅ TypeScript prevents type-related bugs

---

## Testing Strategy

### Manual Testing

**Browser Testing:**
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+
- Mobile browsers

**Device Testing:**
- Desktop (1920x1080, 1366x768)
- Tablet (768x1024)
- Mobile (375x667, 414x896)

**Feature Testing:**
- All user flows
- Form validation
- Audio playback
- Video playback
- localStorage persistence
- Animations smoothness

### Automated Testing

**Not Implemented (Future):**
- Unit tests (Jest + React Testing Library)
- E2E tests (Playwright)
- Visual regression tests

---

## Monitoring & Analytics

### Current State

- ❌ No analytics implemented
- ❌ No error tracking
- ❌ No performance monitoring

### Future Considerations

- Vercel Analytics (privacy-friendly)
- Sentry for error tracking
- Web Vitals monitoring

---

**Architecture Status:** ✅ Complete
**Scalability:** Good for current scope
**Maintainability:** High (clean component structure)
**Performance:** Optimized for production
**Security:** Privacy-focused, no data leaks
