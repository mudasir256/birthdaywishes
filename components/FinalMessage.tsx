'use client'

import { motion } from 'framer-motion'

export default function FinalMessage() {
  return (
    <section className="py-16 md:py-24 px-4 relative z-10 bg-gradient-to-b from-white via-pink-50/50 to-purple-50/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1
          }}
          className="text-8xl md:text-9xl mb-8"
        >
          💕
        </motion.div>
        
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Happy Birthday, My Love!
        </h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="space-y-6 text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed mb-12"
        >
          <p>
            Thank you for being the most amazing person in my life.
          </p>
          <p>
            Thank you for 6 incredible years of love, laughter, and beautiful memories.
          </p>
          <p>
            Thank you for making every day special.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-pink-100 via-purple-100 to-pink-100 rounded-3xl p-8 md:p-12 shadow-xl border border-pink-200"
        >
          <p className="text-2xl md:text-3xl lg:text-4xl text-gray-800 font-light mb-6">
            I love you more than words can express
          </p>
          <div className="flex justify-center gap-4 text-4xl md:text-5xl">
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
            >
              ❤️
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            >
              💖
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
            >
              💕
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
            >
              🌹
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
            >
              ✨
            </motion.span>
          </div>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-xl md:text-2xl text-gray-600 font-light"
        >
          Forever yours, with all my love 💝
        </motion.p>
      </motion.div>
    </section>
  )
}

