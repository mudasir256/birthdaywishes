'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function LoveLetter() {
  return (
    <section className="py-16 md:py-20 px-4 relative z-10 bg-gradient-to-b from-white to-pink-50/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          A Letter From My Heart 💌
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Words I wanted to share with you on this special day
        </p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 shadow-xl border border-pink-200 relative overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0 opacity-10">
            <Image
              src="/images/IMG_6661.png"
              alt="Background"
              fill
              className="object-cover"
            />
          </div>
          
          <div className="relative z-10 space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            <p className="font-semibold text-pink-600 text-xl md:text-2xl mb-6">
              My Dearest Love,
            </p>
            
            <p>
              As I sit here thinking about you on your special day, my heart overflows with love and gratitude. 
              Six years ago, I never could have imagined how much joy you would bring into my life.
            </p>
            
            <p>
              You are the light that brightens my darkest days, the smile that makes everything better, 
              and the love that gives my life meaning. Every moment with you feels like a gift, and I cherish 
              each memory we&apos;ve created together.
            </p>
            
            <p>
              On this birthday, I want you to know that you are loved beyond measure. You are beautiful, 
              inside and out, and I am the luckiest person in the world to call you mine.
            </p>
            
            <p>
              Here&apos;s to another year of adventures, laughter, and growing old together. May all your 
              dreams come true, and may our love continue to grow stronger with each passing day.
            </p>
            
            <p className="mt-8 font-semibold text-pink-600 text-xl md:text-2xl">
              Forever yours,<br />
              With all my love ❤️
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

