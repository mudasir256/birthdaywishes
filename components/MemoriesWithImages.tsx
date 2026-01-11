'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

// Get images for each year
const getYearImages = (year: number) => {
  const allImages = [
    '/images/087ff35d-d82b-41c3-847a-87fc7a57bf76.JPG',
    '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG',
    '/images/6ed40037-1f7d-43ed-b563-8b9c1d7de69d.JPG',
    '/images/IMG_5607.PNG',
    '/images/IMG_6661.png',
    '/images/IMG_7072.JPG',
    '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
    '/images/IMG_0951.JPG',
    '/images/IMG_1252.JPG',
    '/images/IMG_3435.JPG',
    '/images/IMG_4085.JPG',
    '/images/IMG_4104.jpg',
    '/images/IMG_5531.JPG',
    '/images/IMG_5604.PNG',
    '/images/IMG_5605.PNG',
    '/images/IMG_5606.PNG',
    '/images/IMG_6645.jpg',
    '/images/IMG_6646.jpg',
    '/images/IMG_6647.jpg',
    '/images/IMG_6648.jpg',
    '/images/IMG_6649.jpg',
    '/images/IMG_6650.png',
    '/images/IMG_6651.png',
    '/images/IMG_6660.png',
    '/images/IMG_6661.png',
    '/images/IMG_6662.jpg',
    '/images/IMG_6743.JPG',
    '/images/IMG_6973.jpg',
    '/images/IMG_6979.JPG',
    '/images/IMG_7072.JPG',
  ]
  
  // Distribute images across years
  const imagesPerYear = Math.ceil(allImages.length / 6)
  const startIndex = (year - 1) * imagesPerYear
  return allImages.slice(startIndex, startIndex + imagesPerYear).filter(Boolean)
}

const memories = [
  {
    year: 'Year 1',
    title: 'The Beginning',
    description: 'The moment I first saw you, something inside me changed forever. That first conversation, that first smile you gave me - I knew my world would never be the same. When you said yes to being with me, it felt like all the stars aligned. Our first "I love you" wasn\'t just words, it was a promise from my soul to yours.',
    emoji: '🌱',
    color: 'from-pink-400 to-rose-400',
    yearNum: 1
  },
  {
    year: 'Year 2',
    title: 'Growing Together',
    description: 'Every day with you felt like discovering a new part of myself. We learned to navigate life side by side, creating our own little world filled with laughter and love. Those first moments of sharing everything - our dreams, our fears, our hopes - made me realize I had found my home in your heart.',
    emoji: '🌿',
    color: 'from-purple-400 to-pink-400',
    yearNum: 2
  },
  {
    year: 'Year 3',
    title: 'Deeper Love',
    description: 'This year, I fell in love with you all over again, but deeper this time. It wasn\'t just about the butterflies anymore - it was about the comfort of your presence, the way you understood me without words, and how we built our dreams together. Every plan we made, every future we imagined, was painted with the colors of our love.',
    emoji: '🌺',
    color: 'from-blue-400 to-purple-400',
    yearNum: 3
  },
  {
    year: 'Year 4',
    title: 'Stronger Bond',
    description: 'Through every challenge and every joy, we stood together, unbreakable. I watched you grow, and you watched me grow, and somehow we grew into each other. The way you support me, believe in me, and love me unconditionally - that\'s when I knew we were meant to be. Our bond became something sacred, something eternal.',
    emoji: '🌸',
    color: 'from-pink-400 to-orange-400',
    yearNum: 4
  },
  {
    year: 'Year 5',
    title: 'Beautiful Journey',
    description: 'Five years of creating memories that I will treasure forever. Every laugh, every tear, every quiet moment together - they all became pieces of our beautiful story. You\'re not just my love, you\'re my best friend, my confidant, my everything. This journey with you is the greatest adventure of my life.',
    emoji: '🌷',
    color: 'from-purple-400 to-blue-400',
    yearNum: 5
  },
  {
    year: 'Year 6',
    title: 'Forever & Always',
    description: 'Six years have passed, but my love for you feels as fresh as the first day. Every morning I wake up grateful that you chose me, that you stayed, that you love me. We\'ve built something beautiful together, and I can\'t wait to see what the next six years, and all the years after, will bring. Forever yours, always.',
    emoji: '💐',
    color: 'from-rose-400 to-pink-400',
    yearNum: 6
  },
]

export default function MemoriesWithImages() {
  return (
    <section className="py-16 md:py-20 px-4 relative z-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 bg-clip-text text-transparent">
          Our Journey Through Time ⏰
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Special moments from each year together
        </p>
        
        <div className="space-y-8 md:space-y-12">
          {memories.map((memory, index) => {
            const yearImages = getYearImages(memory.yearNum)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                <div className={`bg-gradient-to-r ${memory.color} rounded-3xl p-6 md:p-8 shadow-xl overflow-hidden relative`}>
                  {/* Background Image */}
                  <div className="absolute inset-0 opacity-20">
                    {yearImages[0] && (
                      <Image
                        src={yearImages[0]}
                        alt={memory.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  
                  <div className="relative z-10 grid md:grid-cols-2 gap-6 md:gap-8 items-center">
                    {/* Text Content */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-5xl md:text-6xl">{memory.emoji}</div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-white">{memory.year}</h3>
                          <span className="text-white/80 text-lg md:text-xl">— {memory.title}</span>
                        </div>
                      </div>
                      <p className="text-white/90 text-base md:text-lg leading-relaxed">
                        {memory.description}
                      </p>
                    </div>
                    
                    {/* Image Cards Grid */}
                    {yearImages.length > 0 && (
                      <div className="mt-6 md:mt-0 grid grid-cols-2 gap-3">
                        {yearImages.slice(0, 4).map((img, idx) => (
                          <div key={idx} className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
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
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

