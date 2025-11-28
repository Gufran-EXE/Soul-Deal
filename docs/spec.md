# Death Dealer - Technical Specification

## Overview

Death Dealer is a three-screen Halloween web application that simulates a fictional "deal with the devil" experience. The app guides users through a creepy portal, a multi-step interrogation form, and displays a final "hell ticket" with their registered soul.

## Application States

The application has three main views managed by the `App` component:

### 1. `landing` - Landing Portal
**Purpose:** Entry point that sets the horror atmosphere

**Features:**
- Graveyard cemetery background image
- Dark gradient overlays for depth
- Glitchy title text with blood-red glow
- Background horror music (The Conjuring theme)
- Music toggle button (dev logo in top-right)
- Floating particles and ambient animations
- Pulsing halo behind main card
- Rotating pentagram sigil in corner
- "ENTER THE DEATH DEAL" CTA button

**User Actions:**
- Click anywhere to start music (browser autoplay requirement)
- Click dev logo to toggle music on/off
- Click "ENTER THE DEATH DEAL" to proceed to deal flow

**Transitions:**
- → `deal` when user clicks enter button

---

### 2. `deal` - Deal Flow Form
**Purpose:** Multi-step interrogation to collect fictional soul information

**Features:**
- Angel of Death background image
- Purple/violet glowing border theme
- 5 sequential steps with smooth slide transitions
- Devil dialog bubbles that slide in from top
- Progress indicator (Step X of 5)
- Form validation (required fields)
- Enter key support for quick navigation
- Back/Next navigation buttons
- Confirmation modal before final submission

**Steps:**
1. **Name** - "Tell me their name, mortal..."
2. **Age** - "How old is this fragile vessel?"
3. **Reference** (optional) - "Any other names they hide behind?"
4. **Crime** (textarea) - "What crime draws my attention?"
5. **Place** - "Where does this soul dwell?"

**User Actions:**
- Fill in form fields
- Press Enter to advance (except on textarea)
- Click Back to return to previous step
- Click Next/Submit to advance
- Confirm or cancel final submission in modal

**Validation:**
- Required fields must be filled before advancing
- Next button disabled if current required field is empty
- Optional reference field can be skipped

**Transitions:**
- → `result` when user confirms submission

---

### 3. `result` - Hell Ticket / Result Screen
**Purpose:** Display the completed contract with dramatic finale

**Features:**
- Intensified red background gradient
- Floating ember particles animation
- Glitchy title: "CONTRACT REGISTERED IN THE DEVIL REGISTRY"
- Contract details table showing all collected data
- Random eternal punishment (1 of 8 dark options)
- Live countdown timer starting at 6:66 (426 seconds)
- Soul Ledger showing last 5 deals from localStorage
- Two action buttons: Return to Portal / View Another Deal

**Countdown Behavior:**
- Starts at 6 minutes 66 seconds (426 seconds)
- Updates every second
- When reaches 00:00, displays: "EXECUTION COMPLETE – SOUL TRANSFERRED"
- Purely visual - no real actions occur

**Soul Ledger:**
- Stores last 5 deals in localStorage
- Each entry shows: [timestamp] Name – Crime (truncated)
- Persists across browser sessions
- Automatically prunes to keep only 5 most recent

**User Actions:**
- Click "RETURN TO PORTAL" to go back to landing
- Click "VIEW ANOTHER DEAL" to start new form with cleared data

**Transitions:**
- → `landing` when user clicks return button
- → `deal` when user clicks new deal button

---

## Data Flow

### DealData Interface
```typescript
interface DealData {
  name: string        // Required
  age: string         // Required
  reference: string   // Optional
  crime: string       // Required
  place: string       // Required
}
```

### State Management
- **App Component** manages global state:
  - `view`: 'landing' | 'deal' | 'result'
  - `dealData`: DealData | null

- **DealFlow Component** manages form state:
  - `currentStep`: 0-4
  - `formData`: DealData object
  - `showConfirmation`: boolean

- **ResultScreen Component** manages:
  - `timeLeft`: countdown seconds
  - `isExecuted`: boolean
  - `ledger`: LedgerEntry[]

### localStorage Schema
```typescript
// Key: 'soulLedger'
// Value: JSON array of LedgerEntry objects
interface LedgerEntry {
  timestamp: string  // e.g., "5:30:45 PM"
  name: string       // Soul name
  crime: string      // Truncated to 50 chars
}
```

---

## Component Architecture

### Core Components

**App.tsx**
- Root component
- Manages view state and navigation
- Passes callbacks to child components
- Renders current view based on state

**LandingPage.tsx**
- Entry portal with horror atmosphere
- Manages audio playback
- Ambient animations and effects

**DealFlow.tsx**
- Multi-step form with 5 questions
- Step navigation and validation
- Confirmation modal
- Slide transitions between steps

**ResultScreen.tsx**
- Final contract display
- Countdown timer logic
- localStorage integration for ledger
- Random punishment selection

**GlitchText.tsx**
- Reusable glitch effect component
- Three intensity levels
- Used for titles across screens

---

## Styling & Theme

### Color Palette
- **Blood Red:** `#f97373` - Primary accent, danger, horror
- **Neon Green:** `#39ff14` - Secondary accent, glitch effects
- **Deep Black:** `#0a0a0a` - Primary background
- **Charcoal:** `#1a1a1a` - Secondary background
- **Purple/Violet:** `#6B46C1` - Deal flow theme

### Typography
- **Horror Font:** "Cinzel" (serif) - Titles and headings
- **Body Font:** "Inter" (sans-serif) - Body text and inputs

### Custom Cursors
- **Default:** Skull emoji (💀)
- **Hover:** Skull & crossbones (☠️)

### Animations
- Framer Motion for all transitions
- Glitch effects on titles
- Floating particles
- Pulsing glows
- Slide transitions
- Scale effects on buttons

---

## Safety & Fictional Nature

### Important Constraints

1. **Purely Fictional**
   - No real souls are registered
   - No actual deals are made
   - All data is local to browser

2. **No External Communication**
   - No API calls
   - No server communication
   - No data leaves the user's device

3. **localStorage Only**
   - Soul Ledger stored locally
   - Can be cleared by user
   - No tracking or analytics

4. **Disclaimers**
   - Landing page: "Fictional and for entertainment only"
   - Result screen: "No real souls were harmed"
   - Emphasizes fictional nature throughout

5. **User Control**
   - Music can be toggled off
   - User can exit at any time
   - No forced actions or commitments

---

## Browser Compatibility

### Requirements
- Modern browser with ES6+ support
- JavaScript enabled
- localStorage available
- Audio playback capability

### Tested On
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+

### Known Limitations
- Audio autoplay may be blocked (requires user interaction)
- Custom cursors may not work on touch devices
- Animations may be reduced on low-power devices

---

## Future Enhancements (Optional)

- Multiple language support
- Additional punishment variations
- Sound effects for interactions
- Export contract as image
- Share functionality (without personal data)
- Additional background themes
- More form steps or branching logic
- Achievement system for multiple deals

---

## Development Notes

### Built With Kiro AI
This specification was implemented with significant AI assistance, demonstrating rapid prototyping and polished UI development through AI collaboration.

### Performance Considerations
- Images optimized for web
- Animations use GPU acceleration
- localStorage limited to 5 entries
- Minimal bundle size with Vite

### Accessibility
- Semantic HTML structure
- Keyboard navigation support (Enter key)
- Focus states on interactive elements
- Readable contrast ratios
- Screen reader compatible (with improvements possible)

---

**Last Updated:** November 2024  
**Version:** 1.0.0  
**Status:** Complete - Kiroween Contest Submission
