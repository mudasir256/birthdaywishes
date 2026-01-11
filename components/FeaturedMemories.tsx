'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ImageSlider from './ImageSlider'

const featuredMemories = [
  {
    title: 'Special Moments',
    images: [
      '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG',
      '/images/IMG_6661.png',
      '/images/ce29fe81-38e1-4bfa-8c1b-3ca0c962bac3.JPG',
      '/images/IMG_4106.jpg',
    ],
    emoji: '💕'
  },
  {
    title: 'Adventures Together',
    images: [
      '/images/IMG_7072.JPG',
      '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
      '/images/IMG_0951.JPG',
      '/images/636842f9-9985-46d8-8134-4a6ea655bed9.JPG',
    ],
    emoji: '✈️'
  },
  {
    title: 'Celebrations',
    images: [
      '/images/8008885b-80f6-4e21-8bdb-2c8b21413585.JPG',
      '/images/IMG_6660 2.png',
      '/images/d7b3a930-6362-47ea-97c8-8f7481b23d00.JPG',
      '/images/IMG_6649.jpg',
    ],
    emoji: '🎉'
  },
]

export default function FeaturedMemories() {
  return (
    <section className="py-16 md:py-20 px-4 relative z-10 bg-gradient-to-b from-white to-pink-50/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Featured Memories 🌟
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Some of our most cherished moments
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredMemories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Slider for first card, normal images for others */}
              {index === 0 ? (
                <>
                  <div className="text-center p-6 pb-4">
                    <div className="text-5xl mb-2">{memory.emoji}</div>
                    <h3 className="text-2xl font-bold text-gray-800">{memory.title}</h3>
                  </div>
                  <ImageSlider
                    images={memory.images}
                    autoPlay={true}
                    interval={3500}
                    showDots={memory.images.length > 1}
                    showArrows={memory.images.length > 1}
                    className="rounded-xl overflow-hidden"
                  />
                </>
              ) : (
                <>
                  <div className="text-center p-6 pb-4">
                    <div className="text-5xl mb-2">{memory.emoji}</div>
                    <h3 className="text-2xl font-bold text-gray-800">{memory.title}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-4">
                    {memory.images.slice(0, 4).map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden">
                        <Image
                          src={img}
                          alt={`${memory.title} ${idx + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

