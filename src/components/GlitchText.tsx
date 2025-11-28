import { motion } from 'framer-motion'

/**
 * GlitchText Component
 * 
 * Creates a subtle glitch effect on text using Framer Motion animations.
 * Adds to the "Death Dealer" horror aesthetic with digital corruption vibes.
 * 
 * Features:
 * - Three intensity levels (low, medium, high)
 * - Horizontal offset, skew, and opacity variations
 * - Continuous looping animation for unsettling effect
 */

interface GlitchTextProps {
  children: string
  intensity?: 'low' | 'medium' | 'high'
  className?: string
  style?: React.CSSProperties
}

function GlitchText({ children, intensity = 'medium', className = '', style = {} }: GlitchTextProps) {
  const intensityConfig = {
    low: { x: [-1, 1, -1], skew: [-0.5, 0.5, -0.5], opacity: [0.95, 1, 0.95] },
    medium: { x: [-2, 2, -2], skew: [-1, 1, -1], opacity: [0.9, 1, 0.9] },
    high: { x: [-4, 4, -4], skew: [-2, 2, -2], opacity: [0.85, 1, 0.85] }
  }

  const config = intensityConfig[intensity]

  return (
    <motion.span
      animate={{
        x: config.x,
        skewX: config.skew,
        opacity: config.opacity,
      }}
      transition={{
        duration: 0.3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      className={`inline-block ${className}`}
      style={style}
    >
      {children}
    </motion.span>
  )
}

export default GlitchText
