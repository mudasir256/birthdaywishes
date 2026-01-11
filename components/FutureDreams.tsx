'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const dreams = [
  {
    emoji: '✈️',
    dream: 'Travel the world together',
    description: 'Visit all the places we\'ve dreamed of and create unforgettable memories'
  },
  {
    emoji: '🏡',
    dream: 'Build our dream home',
    description: 'A place filled with love, laughter, and all our favorite things'
  },
  {
    emoji: '🌅',
    dream: 'Watch many more sunrises',
    description: 'Start each new day together, grateful for another day of love'
  },
  {
    emoji: '🎭',
    dream: 'Try new adventures',
    description: 'Explore new hobbies, places, and experiences side by side'
  },
  {
    emoji: '👨‍👩‍👧‍👦',
    dream: 'Grow our family',
    description: 'Share our love and create beautiful memories together'
  },
  {
    emoji: '💍',
    dream: 'Grow old together',
    description: 'Spend a lifetime making memories and falling in love every day'
  },
]

export default function FutureDreams() {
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
          Our Future Dreams Together 🌈
        </h2>
        <p className="text-center text-gray-500 text-lg mb-8">
          All the beautiful things we&apos;ll do together
        </p>
        
        {/* Featured Images Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            '/images/IMG_4085.JPG',
            '/images/IMG_5531.JPG',
            '/images/IMG_5604.PNG',
            '/images/IMG_5605.PNG',
          ].map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="relative aspect-square rounded-xl overflow-hidden shadow-lg"
            >
              <Image
                src={src}
                alt={`Dream ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {dreams.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 rounded-3xl overflow-hidden shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20">
                <Image
                  src={`/images/IMG_${5604 + index}.PNG`}
                  alt={item.dream}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <div className="relative z-10 p-6 md:p-8">
                <div className="text-5xl md:text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                  {item.dream}
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-2xl md:text-3xl text-gray-700 font-light italic">
            &quot;The best is yet to come&quot; 💕
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

