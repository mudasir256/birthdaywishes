'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Celebration() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number; emoji: string }>>([])

  useEffect(() => {
    // Check if this is first visit
    const hasVisited = localStorage.getItem('hasVisited')
    if (!hasVisited) {
      setShowCelebration(true)
      localStorage.setItem('hasVisited', 'true')
      
      // Create confetti
      const emojis = ['🎉', '🎊', '🎈', '🎁', '💝', '✨', '🌟', '💖', '🌹', '💕']
      const newConfetti = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      }))
      setConfetti(newConfetti)
      
      // Hide after animation
      setTimeout(() => setShowCelebration(false), 4000)
    }
  }, [])

  return (
    <AnimatePresence>
      {showCelebration && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm"
        >
          {/* Confetti */}
          {confetti.map((item) => (
            <motion.div
              key={item.id}
              className="absolute text-4xl"
              style={{
                left: `${item.left}%`,
                top: '-50px',
              }}
              animate={{
                y: typeof window !== 'undefined' ? window.innerHeight + 100 : 800,
                rotate: 360 * 2,
                opacity: [1, 1, 0],
              }}
              transition={{
                duration: 3,
                delay: item.delay,
                ease: 'easeOut',
              }}
            >
              {item.emoji}
            </motion.div>
          ))}
          
          {/* Celebration Message */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-center px-8"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ 
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
              className="text-9xl mb-8"
            >
              🎂
            </motion.div>
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4"
            >
              Welcome!
            </motion.h1>
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-700 font-light"
            >
              Get ready for something special! 💕
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

