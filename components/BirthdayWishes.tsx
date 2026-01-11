'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ImageSlider from './ImageSlider'

const wishImages = [
  '/images/IMG_7072.JPG',
  '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
  '/images/IMG_0951.JPG',
  '/images/IMG_1252.JPG',
  '/images/IMG_3435.JPG',
]

const wishes = [
  {
    emoji: '🎂',
    wish: 'May all your birthday wishes come true',
    description: 'I hope this year brings you everything you\'ve ever dreamed of',
    gradient: 'from-pink-500 via-rose-500 to-pink-600',
    cardGradient: 'from-pink-50 to-rose-50'
  },
  {
    emoji: '🌟',
    wish: 'Endless happiness and joy',
    description: 'May every day be filled with laughter and smiles',
    gradient: 'from-yellow-400 via-orange-400 to-pink-400',
    cardGradient: 'from-yellow-50 to-orange-50'
  },
  {
    emoji: '💖',
    wish: 'Love that grows stronger',
    description: 'Our bond will only deepen with each passing year',
    gradient: 'from-red-500 via-pink-500 to-rose-500',
    cardGradient: 'from-red-50 to-pink-50'
  },
  {
    emoji: '🎁',
    wish: 'Adventures and new experiences',
    description: 'Let\'s explore the world together and make more memories',
    gradient: 'from-purple-500 via-pink-500 to-purple-600',
    cardGradient: 'from-purple-50 to-pink-50'
  },
  {
    emoji: '✨',
    wish: 'Health and prosperity',
    description: 'May you always be healthy, happy, and successful',
    gradient: 'from-blue-400 via-purple-400 to-pink-400',
    cardGradient: 'from-blue-50 to-purple-50'
  },
  {
    emoji: '🌹',
    wish: 'Beautiful moments every day',
    description: 'Every moment with you is a gift I treasure',
    gradient: 'from-rose-500 via-pink-500 to-red-500',
    cardGradient: 'from-rose-50 to-pink-50'
  },
]

export default function BirthdayWishes() {
  return (
    <section id="wishes" className="py-16 md:py-20 px-4 relative z-10 bg-gradient-to-b from-white via-pink-50/30 to-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          My Birthday Wishes for You 🎉
        </h2>
        <p className="text-center text-gray-500 text-lg mb-8">
          Special wishes for your special day
        </p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <ImageSlider
            images={wishImages}
            autoPlay={true}
            interval={4500}
            showDots={true}
            showArrows={true}
          />
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {wishes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, y: -8 }}
              className={`bg-gradient-to-br ${item.cardGradient} rounded-3xl overflow-hidden shadow-xl border-2 border-white/50 hover:shadow-2xl hover:border-white transition-all duration-500 text-center relative group backdrop-blur-sm`}
            >
              {/* Decorative gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Sparkle effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" />
              <div className="absolute top-6 right-8 w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-80 animate-pulse" style={{ animationDelay: '0.2s' }} />
              
              {/* Card Image */}
              <div className="relative h-52 md:h-64 overflow-hidden">
                <Image
                  src={wishImages[index % wishImages.length]}
                  alt={item.wish}
                  fill
                  className="object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
                />
                {/* Multi-layer gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-60 group-hover:opacity-70 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
                
                {/* Floating emoji on image */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-4 left-4 text-4xl md:text-5xl drop-shadow-lg"
                >
                  {item.emoji}
                </motion.div>
              </div>
              
              <div className="p-6 md:p-8 relative z-10">
                {/* Animated emoji */}
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.15, 1]
                  }}
                  transition={{ 
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                  className="text-6xl md:text-7xl mb-4 drop-shadow-lg"
                >
                  {item.emoji}
                </motion.div>
                
                {/* Gradient text for wish */}
                <h3 className={`text-xl md:text-2xl font-bold mb-3 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                  {item.wish}
                </h3>
                
                {/* Description with better styling */}
                <p className="text-gray-700 text-base md:text-lg leading-relaxed font-medium">
                  {item.description}
                </p>
                
                {/* Decorative bottom border */}
                <div className={`mt-6 h-1 w-20 mx-auto bg-gradient-to-r ${item.gradient} rounded-full opacity-60 group-hover:opacity-100 group-hover:w-32 transition-all duration-500`} />
              </div>
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

