import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import GlitchText from './GlitchText'

/**
 * LandingPage Component
 * 
 * The creepy portal entrance to the Death Dealer experience.
 * Sets the horror atmosphere with:
 * - Graveyard background with dark overlays
 * - Glitchy title text with blood-red glow
 * - Looping horror music (The Conjuring theme)
 * - Floating particles and ambient animations
 * - Music toggle button (dev logo)
 * - Pulsing halo and floating sigil for depth
 * 
 * Music auto-plays on user interaction (browser requirement).
 */

interface LandingPageProps {
  onEnter: () => void
}

function LandingPage({ onEnter }: LandingPageProps) {
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleEnterClick = () => {
    // Stop music when leaving landing page
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    onEnter()
  }

  const handleGhostClick = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.volume = 0.5
        audioRef.current.play().catch((err) => {
          console.log('Audio play failed:', err.message)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }

  // Start music on any user interaction with the page
  useEffect(() => {
    const startMusic = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.volume = 0.5
        audioRef.current.play().catch((err) => {
          console.log('Audio play failed:', err.message)
        })
      }
    }

    // Try to play on mount
    startMusic()

    // Add click listener to start music on first interaction
    document.addEventListener('click', startMusic, { once: true })
    
    return () => {
      document.removeEventListener('click', startMusic)
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background music */}
      <audio 
        ref={audioRef}
        src="/the_conjuring.mp3"
        loop 
        preload="auto"
        onLoadedData={() => console.log('✅ Audio loaded successfully')}
        onError={(e) => console.error('❌ Audio loading error:', e)}
      />

      {/* Music toggle button with logo */}
      <motion.button
        onClick={handleGhostClick}
        whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
        whileTap={{ scale: 0.9 }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute top-6 right-6 z-50 bg-transparent border-none"
        style={{
          filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.5))',
        }}
        title="Toggle Music"
      >
        <img 
          src="/dev.png" 
          alt="Music Toggle" 
          className="w-12 h-12 object-contain"
          style={{ mixBlendMode: 'normal' }}
        />
      </motion.button>

      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/pngtree-misty-graveyard-cemetery-with-ancient-crosses-and-weathered-tombstones-at-dark-image_19360247.webp)',
        }}
      />
      
      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

      {/* Floating sigil in corner */}
      <motion.div
        className="absolute bottom-10 left-10 text-6xl opacity-20"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        ⛧
      </motion.div>

      {/* Pulsing halo behind card */}
      <motion.div
        className="absolute z-0"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(249,115,115,0.3) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />

      {/* Central terminal card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-2xl mx-4 p-8 rounded-lg border-2 backdrop-blur-sm"
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.85)',
          borderColor: 'var(--color-blood-red)',
          boxShadow: '0 0 40px rgba(249, 115, 115, 0.3), inset 0 0 20px rgba(249, 115, 115, 0.1)'
        }}
      >
        {/* Access level tag */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-xs tracking-widest mb-6 font-mono"
          style={{ color: 'var(--color-neon-green)' }}
        >
          ACCESS LEVEL: FORBIDDEN
        </motion.div>

        {/* Glitchy title */}
        <h1
          className="text-4xl md:text-5xl mb-4 text-center"
          style={{ fontFamily: 'var(--font-family-horror)', color: 'var(--color-blood-red)', textShadow: '0 0 20px rgba(249, 115, 115, 0.8)' }}
        >
          <GlitchText intensity="high">WELCOME TO DEATH DEALER</GlitchText>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-gray-400 mb-8 text-lg italic">
          "Deal a Soul To The Devil Of Hell."
        </p>

        {/* Creepy bullet list */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="space-y-3 mb-8 text-gray-300"
        >
          {[
            "Summon the Devil's ledger",
            "Register a soul in the underworld",
            "Receive a scheduled doom forecast"
          ].map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.2 }}
              className="flex items-center gap-3"
            >
              <span style={{ color: 'var(--color-blood-red)' }}>▸</span>
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ul>

        {/* CTA Button */}
        <motion.button
          onClick={handleEnterClick}
          whileHover={{ 
            scale: 1.05,
            boxShadow: '0 0 60px rgba(249, 115, 115, 0.6)'
          }}
          whileTap={{ scale: 0.95 }}
          animate={{
            y: [0, -3, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="w-full py-4 rounded-lg font-bold text-lg tracking-wider transition-all duration-300"
          style={{
            backgroundColor: 'var(--color-blood-red)',
            color: '#0a0a0a',
            fontFamily: 'var(--font-family-horror)',
            boxShadow: '0 0 30px rgba(249, 115, 115, 0.5)',
          }}
        >
          ENTER THE DEATH DEAL
        </motion.button>

        {/* Safety disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xs text-gray-500 text-center mt-6 italic"
        >
          Fictional and for entertainment only. Real people are under higher protection.
        </motion.p>
      </motion.div>

      {/* Floating particles effect */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: i % 2 === 0 ? 'var(--color-blood-red)' : 'var(--color-neon-green)',
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  )
}

export default LandingPage
