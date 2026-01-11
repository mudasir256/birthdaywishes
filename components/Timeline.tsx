'use client'

import { motion } from 'framer-motion'

const years = [
  { year: 'Year 1', title: 'The Beginning', emoji: '🌱', color: 'from-pink-400 to-rose-400' },
  { year: 'Year 2', title: 'Growing Together', emoji: '🌿', color: 'from-purple-400 to-pink-400' },
  { year: 'Year 3', title: 'Deeper Love', emoji: '🌺', color: 'from-blue-400 to-purple-400' },
  { year: 'Year 4', title: 'Stronger Bond', emoji: '🌸', color: 'from-pink-400 to-orange-400' },
  { year: 'Year 5', title: 'Beautiful Journey', emoji: '🌷', color: 'from-purple-400 to-blue-400' },
  { year: 'Year 6', title: 'Forever & Always', emoji: '💐', color: 'from-rose-400 to-pink-400' },
]

export default function Timeline() {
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
          
          <div className="space-y-8 md:space-y-12">
            {years.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col gap-4 md:gap-6`}
              >
                <div className="flex-1 md:text-right text-center w-full md:w-auto" style={{ order: index % 2 === 0 ? 1 : 2 }}>
                  {index % 2 === 0 && (
                    <motion.div
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`bg-gradient-to-r ${item.color} rounded-2xl p-5 md:p-6 shadow-lg inline-block w-full md:w-auto`}
                    >
                      <div className="text-4xl md:text-5xl mb-2">{item.emoji}</div>
                      <div className="text-white font-bold text-lg md:text-xl">{item.year}</div>
                      <div className="text-white/90 text-sm md:text-base">{item.title}</div>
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
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`bg-gradient-to-r ${item.color} rounded-2xl p-5 md:p-6 shadow-lg inline-block w-full md:w-auto`}
                    >
                      <div className="text-4xl md:text-5xl mb-2">{item.emoji}</div>
                      <div className="text-white font-bold text-lg md:text-xl">{item.year}</div>
                      <div className="text-white/90 text-sm md:text-base">{item.title}</div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

