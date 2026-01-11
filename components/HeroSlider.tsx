'use client'

import { motion } from 'framer-motion'
import ImageSlider from './ImageSlider'

// Get some featured images for the hero slider
const getFeaturedImages = () => {
  return [
    '/images/2260d037-e83c-4508-b98e-d556095e6756.JPG',
    '/images/6ed40037-1f7d-43ed-b563-8b9c1d7de69d.JPG',
    '/images/IMG_5607.PNG',
    '/images/IMG_6661.png',
    '/images/IMG_7072.JPG',
    '/images/50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
  ]
}

export default function HeroSlider() {
  const featuredImages = getFeaturedImages()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="w-full max-w-4xl mx-auto mt-12"
    >
      <ImageSlider
        images={featuredImages}
        autoPlay={true}
        interval={5000}
        showDots={true}
        showArrows={true}
        className="shadow-2xl"
      />
    </motion.div>
  )
}

