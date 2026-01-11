'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

// Sample images for each year - you can customize these
const getYearImages = (year: number) => {
  const allImages = [
    '/images/087ff35d-d82b-41c3-847a-87fc7a57bf76.JPG',
    '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG',
    '/images/6ed40037-1f7d-43ed-b563-8b9c1d7de69d.JPG',
    '/images/IMG_5607.PNG',
    '/images/IMG_7148.JPG',
    '/images/IMG_7072.JPG',
    '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
    '/images/IMG_0951.JPG',
    '/images/IMG_1252.JPG',
    '/images/IMG_3435.JPG',
  ]
  
  // Distribute images across years (you can customize this)
  const imagesPerYear = Math.ceil(allImages.length / 6)
  const startIndex = (year - 1) * imagesPerYear
  return allImages.slice(startIndex, startIndex + imagesPerYear).filter(Boolean)
}

const years = [
  { 
    year: 'Year 1', 
    title: 'The Beginning of Forever', 
    description: 'I asked you for friendship, but you said no. Yet, my heart never gave up. When you finally agreed, it was the best moment of my life. We got married in our first year, and I knew I had found my soulmate.',
    emoji: '🌱', 
    color: 'from-pink-400 to-rose-400', 
    yearNum: 1 
  },
  { 
    year: 'Year 2', 
    title: 'Building Our Love', 
    description: 'Together with love, we made our life better than before. Every day was a new adventure, every moment a treasure. We learned to grow together, to support each other, and to build something beautiful.',
    emoji: '🌿', 
    color: 'from-purple-400 to-pink-400', 
    yearNum: 2 
  },
  { 
    year: 'Year 3', 
    title: 'The Day We Met', 
    description: 'January 18th - A date forever etched in my heart. Just 6 days after your birthday on January 12th, we met physically for the first time. That moment when I saw you in person, I knew all the waiting was worth it. Your smile, your presence, everything was perfect.',
    emoji: '🌺', 
    color: 'from-blue-400 to-purple-400', 
    yearNum: 3 
  },
  { 
    year: 'Year 4', 
    title: 'Growing Stronger', 
    description: 'We spent this year happily, growing together in love and understanding. Every challenge made us stronger, every joy made us closer. Our bond deepened, and I fell in love with you more each day.',
    emoji: '🌸', 
    color: 'from-pink-400 to-orange-400', 
    yearNum: 4 
  },
  { 
    year: 'Year 5', 
    title: 'Beautiful Togetherness', 
    description: 'Another year of happiness, another year of growing together. We created countless memories, shared endless laughter, and built a life filled with love. You became not just my wife, but my best friend, my partner in everything.',
    emoji: '🌷', 
    color: 'from-purple-400 to-blue-400', 
    yearNum: 5 
  },
  { 
    year: 'Year 6', 
    title: 'Forever & Always', 
    description: 'Six years together, and my love for you grows stronger with each passing day. We\'ve spent these years happily, growing together, learning together, and loving together. Here\'s to many more years of this beautiful journey.',
    emoji: '💐', 
    color: 'from-rose-400 to-pink-400', 
    yearNum: 6 
  },
]

export default function TimelineWithImages() {
  return (
    <section id="timeline" className="py-16 md:py-20 px-4 relative z-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          Our 6 Year Journey Together 💑
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12 md:mb-16">
          A beautiful timeline of our love story
        </p>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-pink-200 via-purple-200 to-pink-200 hidden md:block"></div>
          
          <div className="space-y-12 md:space-y-16">
            {years.map((item, index) => {
              const yearImages = getYearImages(item.yearNum)
              const mainImage = yearImages[0] || '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG'
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col gap-6 md:gap-8`}
                >
                  <div className="flex-1 md:text-right text-center w-full md:w-auto" style={{ order: index % 2 === 0 ? 1 : 2 }}>
                    {index % 2 === 0 && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="w-full"
                      >
                        <div className={`bg-gradient-to-r ${item.color} rounded-2xl p-5 md:p-6 shadow-lg mb-4`}>
                          <div className="text-4xl md:text-5xl mb-2">{item.emoji}</div>
                          <div className="text-white font-bold text-lg md:text-xl mb-2">{item.year}</div>
                          <div className="text-white font-semibold text-base md:text-lg mb-3">{item.title}</div>
                          <div className="text-white/90 text-sm md:text-base leading-relaxed">{item.description}</div>
                        </div>
                        {/* Normal Image Card */}
                        <div className="relative rounded-xl overflow-hidden shadow-lg mt-4 aspect-video">
                          <Image
                            src={mainImage}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="relative z-10" style={{ order: 2 }}>
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-pink-200">
                      <span className="text-xl md:text-2xl">{item.emoji}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 md:text-left text-center w-full md:w-auto" style={{ order: index % 2 === 0 ? 3 : 1 }}>
                    {index % 2 !== 0 && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="w-full"
                      >
                        <div className={`bg-gradient-to-r ${item.color} rounded-2xl p-5 md:p-6 shadow-lg mb-4`}>
                          <div className="text-4xl md:text-5xl mb-2">{item.emoji}</div>
                          <div className="text-white font-bold text-lg md:text-xl mb-2">{item.year}</div>
                          <div className="text-white font-semibold text-base md:text-lg mb-3">{item.title}</div>
                          <div className="text-white/90 text-sm md:text-base leading-relaxed">{item.description}</div>
                        </div>
                        {/* Normal Image Card */}
                        <div className="relative rounded-xl overflow-hidden shadow-lg mt-4 aspect-video">
                          <Image
                            src={mainImage}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

