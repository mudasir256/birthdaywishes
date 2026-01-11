'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const backgroundImages = [
  '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG',
  '/images/IMG_6649.jpg',
  '/images/b5654467-c52a-4d82-953c-b91e59097bb2.JPG',
  '/images/IMG_6646.jpg',
  '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
]

export default function Hero() {
  const [currentBgIndex, setCurrentBgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative min-h-[120vh] md:min-h-[140vh] flex flex-col items-center justify-center overflow-hidden py-20 px-4 pt-32 md:pt-40">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image
              src={backgroundImages[currentBgIndex]}
              alt="Background"
              fill
              className="object-cover"
              priority={currentBgIndex === 0}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 via-purple-50/40 to-blue-50/50"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="flex justify-center mb-8"
          >
            <div className="relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40">
              <Image
                src="/images/LOGO.png"
                alt="Logo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
          
          {/* Top Emoji Section */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex justify-center gap-3 md:gap-6 mb-8 text-5xl md:text-7xl"
          >
            <motion.span
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
            >
              🎉
            </motion.span>
            <motion.span
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 0.7
              }}
            >
              🎊
            </motion.span>
            <motion.span
              animate={{ 
                rotate: [0, 5, -5, 5, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
              className="text-6xl md:text-8xl"
            >
              🎂
            </motion.span>
            <motion.span
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 0.7
              }}
            >
              🎈
            </motion.span>
            <motion.span
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
            >
              🎁
            </motion.span>
          </motion.div>
          
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight"
          >
            Happy Birthday
          </motion.h1>
          
          {/* Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent"
          >
            My Beautiful Wife ❤️
          </motion.h2>
          
          {/* Anniversary Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-700 mb-12 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Celebrating 6 Amazing Years Together
          </motion.div>
          
          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '200px' }}
            transition={{ delay: 0.9, duration: 1 }}
            className="h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto mb-12"
          />
          
          {/* Love Messages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="space-y-4 mb-12 max-w-2xl mx-auto"
          >
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light">
              Today is not just your birthday, it&apos;s a celebration of the incredible person you are
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-500 font-light italic">
              Every moment with you is a gift, and I&apos;m grateful for all of them
            </p>
          </motion.div>
          
          {/* Animated Emojis */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex justify-center gap-4 md:gap-6 text-3xl md:text-5xl mb-16"
          >
            <motion.span
              animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            >
              💕
            </motion.span>
            <motion.span
              animate={{ y: [0, -15, 0], rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            >
              🌹
            </motion.span>
            <motion.span
              animate={{ y: [0, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            >
              ✨
            </motion.span>
            <motion.span
              animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            >
              💖
            </motion.span>
            <motion.span
              animate={{ y: [0, -15, 0], rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
            >
              🌟
            </motion.span>
          </motion.div>
          
          {/* Special Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl border border-pink-200/50 max-w-3xl mx-auto mb-12"
          >
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
              &quot;You are my sunshine, my happiness, and my everything. On this special day, I want you to know how much you mean to me. Here&apos;s to another year of adventures, laughter, and love together. I love you more than words can express! 💕&quot;
            </p>
          </motion.div>

          {/* Featured Images in Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mt-12"
          >
            {[
              '/images/6ed40037-1f7d-43ed-b563-8b9c1d7de69d.JPG',
              '/images/IMG_5607.PNG',
              '/images/IMG_6661.png',
              '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
            ].map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                className="relative aspect-square rounded-xl overflow-hidden shadow-lg border-2 border-pink-200"
              >
                <Image
                  src={src}
                  alt={`Memory ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm md:text-base text-gray-500 mb-2">Scroll to explore</p>
          <svg
            className="w-6 h-6 md:w-8 md:h-8 text-pink-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </motion.div>
    </section>
  )
}

