'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const messages = [
  {
    emoji: '💝',
    title: 'You Are My Everything',
    text: 'Every day with you is a gift. Your smile lights up my world, and your love fills my heart with endless joy.',
    bgImage: '/images/IMG_5604.PNG',
  },
  {
    emoji: '🌹',
    title: '6 Years of Love',
    text: 'Six incredible years of laughter, adventures, and growing together. I fall in love with you more each day.',
    bgImage: '/images/IMG_5605.PNG',
  },
  {
    emoji: '✨',
    title: 'My Best Friend',
    text: 'You\'re not just my wife, you\'re my best friend, my partner, and my greatest blessing. Thank you for being you.',
    bgImage: '/images/IMG_5606.PNG',
  },
  {
    emoji: '🎁',
    title: 'Endless Gratitude',
    text: 'I\'m grateful for every moment we\'ve shared, every memory we\'ve made, and every dream we\'re building together.',
    bgImage: '/images/IMG_5607.PNG',
  },
  {
    emoji: '💖',
    title: 'Forever Yours',
    text: 'On your special day, I want you to know that you are loved beyond measure, cherished beyond words, and adored beyond imagination.',
    bgImage: '/images/IMG_4085.JPG',
  },
  {
    emoji: '🌟',
    title: 'My Star',
    text: 'You shine brighter than any star in the sky. Happy birthday to the most amazing woman I know.',
    bgImage: '/images/IMG_5531.JPG',
  },
]

export default function SweetMessages() {
  return (
    <section id="messages" className="py-16 md:py-20 px-4 relative z-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Sweet Messages for You 💕
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12 md:mb-16">
          Words from my heart to yours
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 rounded-3xl overflow-hidden shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20">
                <Image
                  src={message.bgImage}
                  alt={message.title}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <div className="relative z-10 p-6 md:p-8">
                <div className="text-5xl md:text-6xl mb-4 text-center">{message.emoji}</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 text-center">
                  {message.title}
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed text-center">
                  {message.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

