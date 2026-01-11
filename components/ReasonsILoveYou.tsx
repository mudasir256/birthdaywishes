'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const reasonImages = [
  '/images/IMG_0951.JPG',
  '/images/IMG_1252.JPG',
  '/images/IMG_3435.JPG',
  '/images/IMG_4085.JPG',
  '/images/IMG_4104.jpg',
  '/images/IMG_4106.jpg',
  '/images/IMG_4107.jpg',
  '/images/IMG_5531.JPG',
  '/images/IMG_5604.PNG',
  '/images/IMG_5605.PNG',
  '/images/IMG_5606.PNG',
  '/images/IMG_5607.PNG',
]

const reasons = [
  { emoji: '😊', reason: 'Your beautiful smile that lights up my world' },
  { emoji: '💝', reason: 'Your kind heart and caring nature' },
  { emoji: '🌟', reason: 'The way you make every day special' },
  { emoji: '🎨', reason: 'Your creativity and unique perspective' },
  { emoji: '💪', reason: 'Your strength and determination' },
  { emoji: '🤗', reason: 'Your warm hugs that make everything better' },
  { emoji: '🎵', reason: 'Your laughter that\'s music to my ears' },
  { emoji: '🌺', reason: 'Your elegance and grace' },
  { emoji: '🧠', reason: 'Your intelligence and wisdom' },
  { emoji: '❤️', reason: 'The way you love me unconditionally' },
  { emoji: '🌈', reason: 'How you bring color to my life' },
  { emoji: '✨', reason: 'Your magical presence in my life' },
]

export default function ReasonsILoveYou() {
  return (
    <section className="py-16 md:py-20 px-4 relative z-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          Reasons I Love You 💕
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Just a few of the countless reasons why you&apos;re amazing
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 rounded-2xl overflow-hidden shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Card Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <Image
                  src={reasonImages[index % reasonImages.length]}
                  alt={item.reason}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent z-10" />
                <div className="absolute top-4 left-4 text-4xl md:text-5xl z-20">{item.emoji}</div>
              </div>
              <div className="p-6 md:p-8">
                <p className="text-gray-700 text-base md:text-lg font-medium">{item.reason}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

