# 🎃 Death Dealer – Kiroween Costume Contest

A creepy, immersive Halloween web experience where users "make a deal with the devil" in a purely fictional way. This dark-themed UI takes you through a multi-step soul registration process, complete with horror aesthetics, glitch effects, and a countdown to doom.

## 🎭 Concept

Death Dealer is a fictional horror interface that simulates registering a soul in the underworld. Users progress through three main screens:

1. **Landing Portal** - A creepy entrance with graveyard atmosphere and horror music
2. **Deal Flow** - Multi-step interrogation form where the devil collects soul information
3. **Hell Ticket** - Final contract display with countdown timer and eternal punishment

**Important:** This is purely fictional entertainment. No real souls are harmed, and all data is local to your browser.

## 🛠️ Tech Stack

- **Vite** - Lightning-fast build tool and dev server
- **React 19** - UI library with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling with custom dark theme
- **Framer Motion** - Smooth animations and transitions
- **CSS Custom Properties** - Theme variables for horror colors
- **localStorage** - Soul Ledger persistence

## 🚀 How to Run

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation & Development

```bash
# Navigate to project directory
cd death-dealer

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser (usually http://localhost:5173)
```

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 🤖 How Kiro Was Used

This project was built with significant assistance from Kiro AI:

- **Project Scaffolding** - Kiro set up the entire Vite + React + TypeScript project structure with Tailwind CSS configuration
- **Component Architecture** - Kiro designed and implemented the three-screen flow with proper state management
- **Multi-Step Form Logic** - Kiro built the DealFlow component with step navigation, validation, and smooth transitions
- **Animation & Effects** - Kiro created the GlitchText component and implemented Framer Motion animations throughout
- **Horror Aesthetics** - Kiro designed the dark theme with custom cursors, glowing effects, and ambient animations
- **Audio Integration** - Kiro implemented the background music system with toggle controls
- **localStorage Integration** - Kiro added the Soul Ledger feature with persistent history
- **Responsive Design** - Kiro ensured mobile-friendly layouts across all screens
- **Documentation** - Kiro wrote comprehensive comments and this README

Kiro accelerated development significantly, allowing focus on creative direction while handling implementation details.

## 📁 Project Structure

```
death-dealer/
├── public/
│   ├── dev.png                          # Music toggle logo
│   ├── the_conjuring.mp3                # Background horror music
│   ├── pngtree-misty-graveyard...webp   # Landing page background
│   └── 15408-dark-angel...jpg           # Deal flow background
├── src/
│   ├── components/
│   │   ├── LandingPage.tsx              # Creepy portal entrance
│   │   ├── DealFlow.tsx                 # Multi-step form
│   │   ├── ResultScreen.tsx             # Hell ticket display
│   │   └── GlitchText.tsx               # Reusable glitch effect
│   ├── App.tsx                          # Main app orchestration
│   ├── main.tsx                         # React entry point
│   └── index.css                        # Global styles & theme
├── docs/
│   └── spec.md                          # Technical specification
└── README.md                            # This file
```

## 🎨 Features

- **Custom Skull Cursors** - Skull (💀) for normal, skull & crossbones (☠️) on hover
- **Glitch Text Effects** - Three intensity levels for digital corruption aesthetic
- **Horror Music** - Looping Conjuring theme with toggle control
- **Smooth Animations** - Framer Motion for all transitions and effects
- **Form Validation** - Required fields with Enter key support
- **Confirmation Modal** - "Are you sure?" prompt before final submission
- **Doom Countdown** - Live 6:66 minute timer to fictional execution
- **Soul Ledger** - Persistent history of last 5 deals in localStorage
- **Responsive Design** - Works on desktop and mobile devices
- **Dark Theme** - Custom red/purple/green color palette

## ⚠️ Disclaimer

This is a fictional Halloween entertainment project. No real souls are registered, no actual deals are made, and all data stays local in your browser. This project is for fun and creative expression only.

## 🏆 Kiroween Contest

Built for the Kiroween Costume Contest - showcasing how AI-assisted development can create polished, creative experiences quickly.

---

**Made with 🎃 and Kiro AI**
