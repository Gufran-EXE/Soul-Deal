import { useEffect, useRef } from 'react'

/**
 * HellGateTransition Component
 * 
 * Dramatic video transition between form submission and result screen.
 * Plays the underworld scene generation video, creating an immersive
 * "entering the underworld" experience.
 * 
 * Sequence:
 * 1. Video plays automatically
 * 2. When video ends, calls onComplete to show result screen
 * 3. User can also skip by clicking anywhere
 */

interface HellGateTransitionProps {
  onComplete: () => void
}

function HellGateTransition({ onComplete }: HellGateTransitionProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Auto-play video on mount
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log('Video autoplay failed:', err)
        // If autoplay fails, auto-complete after 3 seconds
        setTimeout(onComplete, 3000)
      })
    }
  }, [onComplete])

  const handleVideoEnd = () => {
    onComplete()
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-black cursor-pointer"
      onClick={handleSkip}
      title="Click to skip"
    >
      {/* Video Player */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        onEnded={handleVideoEnd}
        playsInline
        muted={false}
      >
        <source src="/Hell_Gate_Opens_Demon_Declares_Curse.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Skip hint */}
      <div className="absolute bottom-8 right-8 text-gray-500 text-sm italic animate-pulse">
        Click anywhere to skip
      </div>
    </div>
  )
}

export default HellGateTransition
