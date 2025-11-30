import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * DealFlow Component
 * 
 * Multi-step form where the "devil interrogates" the user about a fictional soul.
 * Creates an immersive experience with:
 * - 5 sequential questions with smooth slide transitions
 * - Angel of Death background image with purple glow theme
 * - Devil dialog bubbles that slide in from top
 * - Progress indicator showing current step
 * - Form validation (required fields must be filled)
 * - Enter key support for quick navigation
 * - Confirmation modal before final submission
 * 
 * Collects: name, age, reference (optional), crime, and location.
 */

interface DealData {
  name: string
  age: string
  reference: string
  crime: string
  place: string
}

interface DealFlowProps {
  onComplete: (data: DealData) => void
}

const steps = [
  {
    id: 'name',
    label: 'Name of the condemned',
    placeholder: 'e.g. Sam , Jack , Gufran',
    prompt: 'Tell me their name,',
    type: 'text' as const,
    required: true
  },
  {
    id: 'age',
    label: 'Age of the soul',
    placeholder: 'e.g. 21',
    prompt: 'How old is this fragile vessel?',
    type: 'text' as const,
    required: true
  },
  {
    id: 'reference',
    label: 'Optional reference or alias',
    placeholder: 'e.g. Color tone black',
    prompt: 'Any other names they hide behind?',
    type: 'text' as const,
    required: false
  },
  {
    id: 'crime',
    label: 'Crime committed',
    placeholder: 'e.g. Murder , Robbery',
    prompt: 'What crime draws my attention?',
    type: 'textarea' as const,
    required: true
  },
  {
    id: 'place',
    label: 'Realm / Place of residence',
    placeholder: 'e.g. Phantom Hostel, Block C',
    prompt: 'Where does this soul dwell?',
    type: 'text' as const,
    required: true
  }
]

function DealFlow({ onComplete }: DealFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [formData, setFormData] = useState<DealData>({
    name: '',
    age: '',
    reference: '',
    crime: '',
    place: ''
  })

  const currentStepData = steps[currentStep]
  const currentValue = formData[currentStepData.id as keyof DealData]
  const canProceed = !currentStepData.required || currentValue.trim() !== ''

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1)
      setCurrentStep(currentStep + 1)
    } else {
      // Show confirmation modal on final step
      setShowConfirmation(true)
    }
  }

  const handleConfirmSubmit = () => {
    setShowConfirmation(false)
    onComplete(formData)
  }

  const handleCancelSubmit = () => {
    setShowConfirmation(false)
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1)
      setCurrentStep(currentStep - 1)
    }
  }

  const handleChange = (value: string) => {
    setFormData({
      ...formData,
      [currentStepData.id]: value
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentStepData.type !== 'textarea' && canProceed) {
      e.preventDefault()
      handleNext()
    }
  }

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

  return (
    <>
      <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating lava particles/bubbles */}
      {[...Array(25)].map((_, i) => {
        const size = Math.random() * 8 + 4; // 4-12px
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, #ff6b35 0%, #dc2626 50%, #7f1d1d 100%)'
                : i % 3 === 1
                ? 'radial-gradient(circle, #f59e0b 0%, #dc2626 50%, #991b1b 100%)'
                : 'radial-gradient(circle, #dc2626 0%, #991b1b 50%, #450a0a 100%)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 15px rgba(220, 38, 38, 0.5), 0 0 30px rgba(220, 38, 38, 0.2)',
              filter: 'blur(0.5px)',
              opacity: 0.7
            }}
            animate={{
              y: [0, -50 - Math.random() * 100, -150 - Math.random() * 100],
              x: [0, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 150],
              scale: [1, 1.2, 0.8, 1],
              opacity: [0.3, 0.7, 0.5, 0.3]
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        )
      })}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-2xl w-full rounded-lg border-2 overflow-hidden"
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.85)',
          borderColor: '#dc2626',
          boxShadow: '0 0 20px rgba(220, 38, 38, 0.6), 0 0 40px rgba(220, 38, 38, 0.3), 0 0 60px rgba(249, 115, 115, 0.2)'
        }}
      >
        {/* Lilith GIF background */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/lilith.gif)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 1
          }}
        />

        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content wrapper */}
        <div className="relative z-10 p-8 flex flex-col min-h-[600px]">
          {/* Progress indicator at top */}
          <motion.div
            animate={{
              opacity: [0.7, 1, 0.7],
              textShadow: [
                '0 0 10px rgba(220, 38, 38, 0.8)',
                '0 0 20px rgba(220, 38, 38, 1)',
                '0 0 10px rgba(220, 38, 38, 0.8)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            className="text-center text-sm tracking-widest mb-8 font-mono"
            style={{ color: '#f97373' }}
          >
            STEP {currentStep + 1} OF {steps.length}
          </motion.div>

          {/* Spacer to push content to bottom */}
          <div className="flex-1" />

          {/* Question flow at bottom */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="space-y-4"
              >
                {/* Devil dialog bubble */}
                <motion.div
                  initial={{ opacity: 0, y: -30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="relative mb-6 p-4 rounded-2xl"
                  style={{
                    backgroundColor: 'rgba(220, 38, 38, 0.2)',
                    border: '2px solid rgba(220, 38, 38, 0.6)',
                    boxShadow: '0 0 20px rgba(220, 38, 38, 0.4), 0 0 40px rgba(249, 115, 115, 0.2)'
                  }}
                >
                  {/* Speech bubble tail */}
                  <div 
                    className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: '10px solid transparent',
                      borderRight: '10px solid transparent',
                      borderBottom: '15px solid rgba(220, 38, 38, 0.6)'
                    }}
                  />
                  <p
                    className="text-lg text-center italic"
                    style={{ 
                      fontFamily: 'var(--font-family-horror)',
                      color: '#f97373',
                      textShadow: '0 0 15px rgba(249, 115, 115, 0.6)'
                    }}
                  >
                    "{currentStepData.prompt}"
                  </p>
                </motion.div>

                {/* Label */}
                <label className="block text-white mb-2 text-sm tracking-wide">
                  {currentStepData.label}
                  {!currentStepData.required && (
                    <span className="text-gray-400 ml-2">(optional)</span>
                  )}
                </label>

                {/* Input field */}
                {currentStepData.type === 'textarea' ? (
                  <textarea
                    value={currentValue}
                    onChange={(e) => handleChange(e.target.value)}
                    placeholder={currentStepData.placeholder}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-black/70 border-2 text-white placeholder-gray-500 focus:outline-none transition-colors"
                    style={{
                      borderColor: 'rgba(220, 38, 38, 0.6)',
                      boxShadow: '0 0 20px rgba(220, 38, 38, 0.3)'
                    }}
                    autoFocus
                  />
                ) : (
                  <input
                    type="text"
                    value={currentValue}
                    onChange={(e) => handleChange(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={currentStepData.placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-black/70 border-2 text-white placeholder-gray-500 focus:outline-none transition-colors"
                    style={{
                      borderColor: 'rgba(220, 38, 38, 0.6)',
                      boxShadow: '0 0 20px rgba(220, 38, 38, 0.3)'
                    }}
                    autoFocus
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-6">
            <motion.button
              onClick={handleBack}
              disabled={currentStep === 0}
              whileHover={{ scale: currentStep === 0 ? 1 : 1.05 }}
              whileTap={{ scale: currentStep === 0 ? 1 : 0.95 }}
              className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'rgba(220, 38, 38, 0.2)',
                color: '#f97373',
                border: '2px solid #dc2626',
                fontFamily: 'var(--font-family-horror)'
              }}
            >
              BACK
            </motion.button>

            <motion.button
              onClick={handleNext}
              disabled={!canProceed}
              whileHover={{ 
                scale: canProceed ? 1.05 : 1,
                boxShadow: canProceed ? '0 0 40px rgba(220, 38, 38, 0.8)' : undefined
              }}
              whileTap={{ scale: canProceed ? 0.95 : 1 }}
              className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: canProceed ? '#dc2626' : 'rgba(220, 38, 38, 0.3)',
                color: canProceed ? '#fff' : '#aaa',
                fontFamily: 'var(--font-family-horror)',
                boxShadow: canProceed ? '0 0 30px rgba(220, 38, 38, 0.6)' : 'none'
              }}
            >
              {currentStep === steps.length - 1 ? 'SUBMIT' : 'NEXT'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-md w-full p-8 rounded-lg border-2"
              style={{
                backgroundColor: 'rgba(10, 10, 10, 0.95)',
                borderColor: '#dc2626',
                boxShadow: '0 0 40px rgba(220, 38, 38, 0.6)'
              }}
            >
              {/* Warning icon */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-6xl text-center mb-6"
              >
                ⚠️
              </motion.div>

              {/* Confirmation message */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-center mb-8 italic leading-relaxed"
                style={{ 
                  fontFamily: 'var(--font-family-horror)',
                  color: '#f97373',
                  textShadow: '0 0 20px rgba(249, 115, 115, 0.6)'
                }}
              >
                "Once a soul is registered, even I cannot easily undo it… Proceed?"
              </motion.p>

              {/* Action buttons */}
              <div className="flex gap-4">
                <motion.button
                  onClick={handleCancelSubmit}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all"
                  style={{
                    backgroundColor: 'rgba(220, 38, 38, 0.2)',
                    color: '#f97373',
                    border: '2px solid #dc2626',
                    fontFamily: 'var(--font-family-horror)'
                  }}
                >
                  CANCEL
                </motion.button>

                <motion.button
                  onClick={handleConfirmSubmit}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 40px rgba(220, 38, 38, 0.8)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all"
                  style={{
                    backgroundColor: '#dc2626',
                    color: '#fff',
                    fontFamily: 'var(--font-family-horror)',
                    boxShadow: '0 0 30px rgba(220, 38, 38, 0.6)'
                  }}
                >
                  PROCEED
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default DealFlow
