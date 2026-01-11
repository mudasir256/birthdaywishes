'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 border-t border-pink-200 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="relative w-16 h-16 md:w-20 md:h-20">
              <Image
                src="/images/LOGO.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Birthday Surprise
              </h3>
              <p className="text-sm text-gray-600">6 Years of Love</p>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center md:text-right"
          >
            <p className="text-gray-700 text-lg md:text-xl font-light mb-2">
              Made with ❤️ for someone special
            </p>
            <p className="text-gray-500 text-sm">
              © {currentYear} All rights reserved
            </p>
          </motion.div>
        </div>

        {/* Decorative Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent mt-8 md:mt-12"
        />

        {/* Social/Contact Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-6 mt-8 text-3xl"
        >
          <motion.span
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="cursor-pointer"
          >
            💕
          </motion.span>
          <motion.span
            whileHover={{ scale: 1.2, rotate: -10 }}
            className="cursor-pointer"
          >
            🌹
          </motion.span>
          <motion.span
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="cursor-pointer"
          >
            ✨
          </motion.span>
        </motion.div>
      </div>
    </footer>
  )
}

