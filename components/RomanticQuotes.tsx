'use client'

import { motion } from 'framer-motion'

const quotes = [
  {
    quote: "You are my today and all of my tomorrows.",
    author: "Leo Christopher"
  },
  {
    quote: "I love you not only for what you are, but for what I am when I am with you.",
    author: "Roy Croft"
  },
  {
    quote: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    author: "Lao Tzu"
  },
  {
    quote: "The best thing to hold onto in life is each other.",
    author: "Audrey Hepburn"
  },
  {
    quote: "I would rather spend one lifetime with you, than face all the ages of this world alone.",
    author: "J.R.R. Tolkien"
  },
  {
    quote: "You are my heart, my life, my one and only thought.",
    author: "Arthur Conan Doyle"
  },
]

export default function RomanticQuotes() {
  return (
    <section className="py-16 md:py-20 px-4 relative z-10 bg-gradient-to-b from-pink-50/50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">
          Words of Love 💖
        </h2>
        <p className="text-center text-gray-500 text-lg mb-12">
          Beautiful quotes that remind me of us
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {quotes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border-l-4 border-pink-400 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">💕</div>
              <p className="text-gray-700 text-lg md:text-xl italic mb-4 leading-relaxed">
                &quot;{item.quote}&quot;
              </p>
              <p className="text-gray-500 text-sm md:text-base font-medium">
                — {item.author}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

