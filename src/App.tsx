import { useState, useRef } from 'react'
import LandingPage from './components/LandingPage'
import DealFlow from './components/DealFlow'
import HellGateTransition from './components/HellGateTransition'
import ResultScreen from './components/ResultScreen'

/**
 * Death Dealer - Main App Component
 * 
 * Orchestrates the four-screen experience of the "Death Dealer" Halloween app:
 * 1. Landing Page - Creepy portal entrance with horror atmosphere
 * 2. Deal Flow - Multi-step form to "register a soul" with the devil
 * 3. Hell Gate Transition - Dramatic door-opening animation
 * 4. Result Screen - Hell ticket showing the completed contract with countdown
 * 
 * State Management:
 * - view: Controls which screen is displayed
 * - dealData: Stores the collected form data from the deal flow
 * 
 * This is a purely fictional, entertainment-focused Halloween experience.
 */

type View = 'landing' | 'deal' | 'gate' | 'result'

interface DealData {
  name: string
  age: string
  reference: string
  crime: string
  place: string
}

function App() {
  const [view, setView] = useState<View>('landing')
  const [dealData, setDealData] = useState<DealData | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Navigate from landing page to deal form and start music
  const handleEnterDeal = () => {
    setView('deal')
    // Start music when entering deal form
    if (audioRef.current) {
      audioRef.current.volume = 0.5
      audioRef.current.play().catch((err) => {
        console.log('Audio play failed:', err.message)
      })
    }
  }

  // Handle form completion and navigate to hell gate transition
  const handleDealComplete = (data: DealData) => {
    console.log('🔥 Deal completed with data:', data)
    setDealData(data)
    // Stop music when submitting form
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setView('gate') // Show gate animation first
  }

  // Handle gate animation completion and show result screen
  const handleGateComplete = () => {
    setView('result')
  }

  // Return to landing page and clear data
  const handleReturnHome = () => {
    setView('landing')
    setDealData(null)
  }

  // Start a new deal (clear previous data)
  const handleNewDeal = () => {
    setView('deal')
    setDealData(null)
  }

  return (
    <div className="dark min-h-screen w-full bg-gradient-to-b from-black via-red-950/20 to-black vignette">
      {/* Background music - controlled by App */}
      <audio 
        ref={audioRef}
        src="/the_conjuring.mp3"
        loop 
        preload="auto"
      />

      {view === 'landing' && <LandingPage onEnter={handleEnterDeal} />}
      
      {view === 'deal' && <DealFlow onComplete={handleDealComplete} />}
      
      {view === 'gate' && <HellGateTransition onComplete={handleGateComplete} />}
      
      {view === 'result' && dealData && (
        <ResultScreen 
          dealData={dealData} 
          onReturnHome={handleReturnHome}
          onNewDeal={handleNewDeal}
        />
      )}
    </div>
  )
}

export default App
