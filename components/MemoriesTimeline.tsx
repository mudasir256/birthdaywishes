'use client'

import { motion } from 'framer-motion'

const memories = [
  {
    year: 'Year 1',
    title: 'The Beginning',
    memories: ['Our first meeting', 'First date', 'First "I love you"'],
    emoji: '🌱',
    color: 'from-pink-400 to-rose-400'
  },
  {
    year: 'Year 2',
    title: 'Growing Together',
    memories: ['Moving in together', 'First vacation', 'Meeting families'],
    emoji: '🌿',
    color: 'from-purple-400 to-pink-400'
  },
  {
    year: 'Year 3',
    title: 'Deeper Love',
    memories: ['Our engagement', 'Planning our future', 'Building dreams'],
    emoji: '🌺',
    color: 'from-blue-400 to-purple-400'
  },
  {
    year: 'Year 4',
    title: 'Stronger Bond',
    memories: ['Our wedding day', 'Honeymoon adventures', 'Starting our life'],
    emoji: '🌸',
    color: 'from-pink-400 to-orange-400'
  },
  {
    year: 'Year 5',
    title: 'Beautiful Journey',
    memories: ['First anniversary', 'New adventures', 'Creating memories'],
    emoji: '🌷',
    color: 'from-purple-400 to-blue-400'
  },
  {
    year: 'Year 6',
    title: 'Forever & Always',
    memories: ['Six years together', 'Still in love', 'Many more to come'],
    emoji: '💐',
    color: 'from-rose-400 to-pink-400'
  },
]

export default function MemoriesTimeline() {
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
          {/*  ⏰ */}
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Special moments from each year together
        </p>
        
        <div className="space-y-8 md:space-y-12">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative"
            >
              <div className={`bg-gradient-to-r ${memory.color} rounded-3xl p-6 md:p-8 shadow-xl`}>
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="text-5xl md:text-6xl flex-shrink-0">{memory.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-white">{memory.year}</h3>
                      <span className="text-white/80 text-lg md:text-xl">— {memory.title}</span>
                    </div>
                    <ul className="space-y-2">
                      {memory.memories.map((item, idx) => (
                        <li key={idx} className="text-white/90 text-base md:text-lg flex items-center gap-2">
                          <span className="text-white">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

