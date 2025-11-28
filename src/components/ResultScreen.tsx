import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import GlitchText from './GlitchText'

/**
 * ResultScreen Component
 * 
 * The "Hell Ticket" / "Death Note" showing the completed contract.
 * Creates a climactic finale with:
 * - Intensified red background with floating ember particles
 * - Contract details displayed in a glowing card
 * - Random eternal punishment from 8 dark options
 * - Live countdown timer (6:66 minutes) to fictional "execution"
 * - Soul Ledger showing last 5 deals (stored in localStorage)
 * - Options to return home or create another deal
 * 
 * This is purely fictional - no real actions occur when countdown ends.
 */

interface DealData {
  name: string
  age: string
  reference: string
  crime: string
  place: string
}

interface ResultScreenProps {
  dealData: DealData
  onReturnHome: () => void
  onNewDeal: () => void
}

interface LedgerEntry {
  timestamp: string
  name: string
  crime: string
}

const punishments = [
  "The sinner is beaten in complete darkness with no escape.",
  "The sinner is thrown into a blind-dark pit filled with fear and pain.",
  "The sinner is chased and torn apart by terrifying creatures.",
  "The sinner is burned and bitten by fiery beasts born from their sins.",
  "The sinner is boiled alive in a huge pot of scorching hot oil.",
  "The sinner is forced to embrace burning metal shapes endlessly.",
  "The sinner is crushed and beaten like grain between grinding machines.",
  "The sinner is knocked unconscious and repeatedly tortured on waking."
]

function ResultScreen({ dealData, onReturnHome, onNewDeal }: ResultScreenProps) {
  const [timeLeft, setTimeLeft] = useState(426) // 6 minutes 66 seconds = 426 seconds
  const [isExecuted, setIsExecuted] = useState(false)
  const [punishment] = useState(() => punishments[Math.floor(Math.random() * punishments.length)])
  const [ledger, setLedger] = useState<LedgerEntry[]>([])

  // Load and save to soul ledger
  useEffect(() => {
    // Load existing ledger
    const savedLedger = localStorage.getItem('soulLedger')
    const existingLedger: LedgerEntry[] = savedLedger ? JSON.parse(savedLedger) : []

    // Add new entry
    const newEntry: LedgerEntry = {
      timestamp: new Date().toLocaleTimeString(),
      name: dealData.name,
      crime: dealData.crime.substring(0, 50) + (dealData.crime.length > 50 ? '...' : '')
    }

    // Keep only last 5 entries
    const updatedLedger = [newEntry, ...existingLedger].slice(0, 5)
    localStorage.setItem('soulLedger', JSON.stringify(updatedLedger))
    setLedger(updatedLedger)
  }, [dealData])

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsExecuted(true)
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsExecuted(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      {/* Intensified red background */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950 via-black to-red-950" />
      
      {/* Animated embers/particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: i % 3 === 0 ? '#ff4444' : i % 3 === 1 ? '#ff8800' : '#ffaa00',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, -200],
            x: [0, Math.random() * 40 - 20],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Hell Ticket Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative max-w-3xl w-full p-8 rounded-lg border-2"
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.95)',
          borderColor: 'var(--color-blood-red)',
          boxShadow: '0 0 60px rgba(249, 115, 115, 0.6), 0 0 100px rgba(249, 115, 115, 0.4), inset 0 0 40px rgba(249, 115, 115, 0.1)'
        }}
      >
        {/* Title */}
        <h1
          className="text-3xl md:text-4xl text-center mb-8 tracking-wider"
          style={{ 
            fontFamily: 'var(--font-family-horror)',
            color: 'var(--color-blood-red)',
            textShadow: '0 0 30px rgba(249, 115, 115, 0.8)'
          }}
        >
          <GlitchText intensity="medium">CONTRACT REGISTERED IN THE DEVIL REGISTRY</GlitchText>
        </h1>

        {/* Death Note Details */}
        <div className="space-y-4 mb-8 text-gray-300">
          <div className="grid grid-cols-3 gap-4 pb-2 border-b border-red-900/50">
            <span className="text-gray-500 text-sm">FIELD</span>
            <span className="text-gray-500 text-sm col-span-2">DETAILS</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <span className="text-red-400 font-bold">Condemned Name:</span>
            <span className="col-span-2 text-lg">{dealData.name}</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <span className="text-red-400 font-bold">Age:</span>
            <span className="col-span-2">{dealData.age}</span>
          </div>

          {dealData.reference && (
            <div className="grid grid-cols-3 gap-4">
              <span className="text-red-400 font-bold">Alias:</span>
              <span className="col-span-2 italic">{dealData.reference}</span>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <span className="text-red-400 font-bold">Crime:</span>
            <span className="col-span-2">{dealData.crime}</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <span className="text-red-400 font-bold">Location:</span>
            <span className="col-span-2">{dealData.place}</span>
          </div>
        </div>

        {/* Punishment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-4 rounded-lg mb-6"
          style={{
            backgroundColor: 'rgba(249, 115, 115, 0.1)',
            border: '1px solid rgba(249, 115, 115, 0.3)'
          }}
        >
          <p className="text-sm text-gray-500 mb-2">ETERNAL PUNISHMENT:</p>
          <p className="text-gray-300 italic leading-relaxed">{punishment}</p>
        </motion.div>

        {/* Doom Countdown */}
        <motion.div
          animate={{
            scale: isExecuted ? [1, 1.1, 1] : 1
          }}
          transition={{
            duration: 0.5,
            repeat: isExecuted ? Infinity : 0
          }}
          className="text-center mb-8"
        >
          {!isExecuted ? (
            <>
              <p className="text-sm text-gray-500 mb-2">DEATH COUNTDOWN:</p>
              <motion.div
                animate={{
                  color: timeLeft < 60 ? ['#f97373', '#ff0000', '#f97373'] : '#f97373'
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity
                }}
                className="text-5xl font-mono font-bold"
                style={{ 
                  fontFamily: 'var(--font-family-horror)',
                  textShadow: '0 0 30px rgba(249, 115, 115, 0.8)'
                }}
              >
                {formatTime(timeLeft)}
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold"
              style={{ 
                fontFamily: 'var(--font-family-horror)',
                color: 'var(--color-neon-green)',
                textShadow: '0 0 30px rgba(57, 255, 20, 0.8)'
              }}
            >
              EXECUTION COMPLETE – SOUL TRANSFERRED
            </motion.div>
          )}
        </motion.div>

        {/* Soul Ledger */}
        {ledger.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-6 p-4 rounded-lg"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(249, 115, 115, 0.3)'
            }}
          >
            <h3 className="text-sm text-gray-500 mb-3 tracking-wider" style={{ fontFamily: 'var(--font-family-horror)' }}>
              RECENT SOUL LEDGER:
            </h3>
            <div className="space-y-2">
              {ledger.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="text-xs text-gray-400 font-mono flex gap-2"
                >
                  <span className="text-red-400">[{entry.timestamp}]</span>
                  <span className="text-gray-300">{entry.name}</span>
                  <span className="text-gray-500">–</span>
                  <span className="text-gray-400 italic">{entry.crime}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <motion.button
            onClick={onReturnHome}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all"
            style={{
              backgroundColor: 'rgba(249, 115, 115, 0.2)',
              color: 'var(--color-blood-red)',
              border: '2px solid var(--color-blood-red)',
              fontFamily: 'var(--font-family-horror)'
            }}
          >
            RETURN TO PORTAL
          </motion.button>

          <motion.button
            onClick={onNewDeal}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px rgba(249, 115, 115, 0.8)'
            }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 rounded-lg font-bold tracking-wider transition-all"
            style={{
              backgroundColor: 'var(--color-blood-red)',
              color: '#0a0a0a',
              fontFamily: 'var(--font-family-horror)',
              boxShadow: '0 0 30px rgba(249, 115, 115, 0.6)'
            }}
          >
            VIEW ANOTHER DEAL
          </motion.button>
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xs text-gray-600 text-center mt-6 italic"
        >
               The Soul Will Be Tortured And Will Be Suffered From Punishments In Hell
        </motion.p>
      </motion.div>
    </div>
  )
}

export default ResultScreen
