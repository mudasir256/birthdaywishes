'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface HeaderProps {
  isModalOpen?: boolean
}

export default function Header({ isModalOpen = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
        isModalOpen 
          ? 'z-0 opacity-0 pointer-events-none' 
          : 'z-40 opacity-100'
      } ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-r from-pink-100/95 via-purple-100/95 to-pink-100/95 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative w-20 h-20 md:w-20 md:h-20">
              <Image
                src="/images/LOGO.png"
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('hero')}
              className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                scrolled ? 'text-gray-700' : 'text-pink-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('messages')}
              className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                scrolled ? 'text-gray-700' : 'text-pink-700'
              }`}
            >
              Messages
            </button>
            <button
              onClick={() => scrollToSection('timeline')}
              className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                scrolled ? 'text-gray-700' : 'text-pink-700'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                scrolled ? 'text-gray-700' : 'text-pink-700'
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('wishes')}
              className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                scrolled ? 'text-gray-700' : 'text-pink-700'
              }`}
            >
              Wishes
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-pink-700 hover:bg-pink-100'
            }`}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            <button
              onClick={() => scrollToSection('hero')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('messages')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Messages
            </button>
            <button
              onClick={() => scrollToSection('timeline')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Timeline
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('wishes')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Wishes
            </button>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  )
}

