import { motion } from 'framer-motion'
import { useEffect } from 'react'
import GlitchText from './GlitchText'

/**
 * HellGateTransition Component
 * 
 * Dramatic transition animation between form submission and result screen.
 * Features two stone doors that slide open to reveal hell light, creating
 * an immersive "entering the underworld" experience.
 * 
 * Animation sequence:
 * 1. Doors start closed in center
 * 2. Hell light glows behind them
 * 3. Doors slide apart (left/right) over 2 seconds
 * 4. Brief pause for dramatic effect
 * 5. Calls onComplete to show result screen
 */

interface HellGateTransitionProps {
  onComplete: () => void
}

function HellGateTransition({ onComplete }: HellGateTransitionProps) {
  // Auto-complete after animation finishes
  useEffect(() => {
    // Animation duration (2s) + pause (0.8s) = 2.8s total
    const timer = setTimeout(() => {
      onComplete()
    }, 2800)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Dark background with red gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/40 to-black" />
      
      {/* Ambient red glow */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: 'radial-gradient(circle at center, rgba(220, 38, 38, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />

      {/* Hell Gate Container */}
      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-6xl px-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 
            className="text-2xl md:text-3xl mb-2 tracking-widest"
            style={{ 
              fontFamily: 'var(--font-family-horror)',
              color: 'var(--color-blood-red)',
              textShadow: '0 0 20px rgba(249, 115, 115, 0.6)'
            }}
          >
            <GlitchText intensity="low">GATE TO THE NETHER REGISTRY</GlitchText>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-sm text-gray-500 italic"
          >
            Opening access for this fictional contract...
          </motion.p>
        </motion.div>

        {/* Gate Structure */}
        <div className="relative flex items-center justify-center w-full h-[60vh] md:h-[70vh]">
          {/* Hell Light Behind Doors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.5, 1, 0.8],
              scale: [0.8, 1.2, 1]
            }}
            transition={{
              duration: 2,
              ease: "easeInOut"
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div 
              className="w-2 md:w-4 h-full animate-pulse"
              style={{
                background: 'linear-gradient(to bottom, #7f1d1d, #dc2626, #f59e0b)',
                boxShadow: '0 0 60px rgba(220, 38, 38, 0.8), 0 0 120px rgba(220, 38, 38, 0.4)',
                filter: 'blur(8px)'
              }}
            />
          </motion.div>

          {/* Left Door */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '-100%' }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute left-1/2 h-full w-[45vw] md:w-[35vw] origin-right"
            style={{
              background: 'linear-gradient(to right, #18181b 0%, #27272a 50%, #3f3f46 100%)',
              borderRight: '2px solid rgba(127, 29, 29, 0.6)',
              boxShadow: 'inset -20px 0 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(127, 29, 29, 0.3)'
            }}
          >
            {/* Door details - cracks and texture */}
            <div className="absolute inset-0 opacity-40">
              <div className="absolute top-1/4 left-1/4 w-1 h-32 bg-zinc-950 transform -rotate-12" />
              <div className="absolute top-1/2 right-1/3 w-1 h-24 bg-zinc-950 transform rotate-6" />
              <div className="absolute bottom-1/3 left-1/2 w-1 h-20 bg-zinc-950 transform -rotate-3" />
            </div>
            
            {/* Door frame detail */}
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-zinc-800 to-transparent" />
          </motion.div>

          {/* Right Door */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute right-1/2 h-full w-[45vw] md:w-[35vw] origin-left"
            style={{
              background: 'linear-gradient(to left, #18181b 0%, #27272a 50%, #3f3f46 100%)',
              borderLeft: '2px solid rgba(127, 29, 29, 0.6)',
              boxShadow: 'inset 20px 0 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(127, 29, 29, 0.3)'
            }}
          >
            {/* Door details - cracks and texture */}
            <div className="absolute inset-0 opacity-40">
              <div className="absolute top-1/3 right-1/4 w-1 h-28 bg-zinc-950 transform rotate-12" />
              <div className="absolute top-2/3 left-1/3 w-1 h-24 bg-zinc-950 transform -rotate-6" />
              <div className="absolute bottom-1/4 right-1/2 w-1 h-20 bg-zinc-950 transform rotate-3" />
            </div>
            
            {/* Door frame detail */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-zinc-800 to-transparent" />
          </motion.div>

          {/* Center seam glow */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ 
              opacity: [0, 1, 0.8],
              scaleY: [0, 1, 1]
            }}
            transition={{
              duration: 1.5,
              ease: "easeOut"
            }}
            className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2"
            style={{
              background: 'linear-gradient(to bottom, transparent, #dc2626, transparent)',
              boxShadow: '0 0 20px rgba(220, 38, 38, 0.8)',
              filter: 'blur(2px)'
            }}
          />
        </div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.7] }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-xs text-gray-600 text-center italic"
        >
          The gates of the underworld open for your contract...
        </motion.p>
      </div>

      {/* Floating embers */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: i % 2 === 0 ? '#dc2626' : '#f59e0b',
            left: `${10 + i * 6}%`,
            bottom: `${Math.random() * 20}%`,
          }}
          animate={{
            y: [0, -200, -400],
            x: [0, Math.random() * 40 - 20],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  )
}

export default HellGateTransition
