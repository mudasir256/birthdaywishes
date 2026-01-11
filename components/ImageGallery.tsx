'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

// All images from the images folder (excluding LOGO.png)
const getAllImages = () => {
  const images = [
    // UUID named images
    '087ff35d-d82b-41c3-847a-87fc7a57bf76.JPG',
    '0ad2bbac-d383-4b9d-8de7-17449c04e736.JPG',
    '2260d037-e83c-4508-b98e-d556095e6756.JPG',
    '245f6237-054c-4aa5-9c6f-533a1ac6843f.JPG',
    '307d1695-7695-4fe8-b440-8adf17e55203.JPG',
    '328e8ead-d474-4b63-8044-0525c2f8a8ad.JPG',
    '5089a63e-9807-456e-9f6d-7741d24e0450.JPG',
    '50c57568-2cf0-41ef-b77e-62bb033a6310.JPG',
    '61c561ec-0dbb-44a6-b6a9-a7842e31b8b1.JPG',
    '636842f9-9985-46d8-8134-4a6ea655bed9.JPG',
    '6527736b-b1d0-4a58-9651-82c675162f34.JPG',
    '6ddcc4ee-1c36-42ee-892e-91a2db799027.JPG',
    '6ed40037-1f7d-43ed-b563-8b9c1d7de69d.JPG',
    '6ff0476f-a7af-4c7b-8d59-f0cb6ec6008f.JPG',
    '8008885b-80f6-4e21-8bdb-2c8b21413585.JPG',
    '824b8779-6f23-4cdc-9436-6664a8d7b47a.JPG',
    '84ac61ba-5778-46bc-84e7-c3e7f4dbf84c.JPG',
    '85085525-f35b-4321-9f57-4f0ffc99ffb3.JPG',
    '8aec64bf-18af-43c8-9cea-0f0885419eb8.JPG',
    '97dbb4b5-f670-47a3-bca0-6ba124938067.JPG',
    '98281c16-e647-47ef-84eb-9a90492fbf2d.JPG',
    'b5654467-c52a-4d82-953c-b91e59097bb2.JPG',
    'b7cd14c6-16f2-4329-9650-0d77c901ef97.JPG',
    'b9c48f07-2b9b-4b04-8a79-e30e3d408f44.JPG',
    'ce29fe81-38e1-4bfa-8c1b-3ca0c962bac3.JPG',
    'cf4ffb01-20a8-4609-8a34-316185f5527d.JPG',
    'cf972cac-cd1b-4eb8-b5df-667bca820a9b.JPG',
    'd40629ee-9b9e-4b75-9943-eddd48bf6f7d.JPG',
    'd7b3a930-6362-47ea-97c8-8f7481b23d00.JPG',
    'd9f091e8-d7ac-4949-985b-813706eb654e.JPG',
    'dfb5e43d-f0c9-4d90-b593-d3d3af0689f8.JPG',
    'e34dffa1-2839-448b-9c45-147a4eefb248.JPG',
    'e5d4b54f-648f-42f6-be41-5d5592baf6d8.JPG',
    'ea0dfa85-d298-4d48-9085-17125d72a3ab.JPG',
    'f19d4946-b7d9-409d-854d-11a3fe20cb0b.JPG',
    'f3c30ad2-6044-4126-92bb-226433abcda9.JPG',
    // IMG named images
    'IMG_0951.JPG',
    'IMG_1252.JPG',
    'IMG_3435.JPG',
    'IMG_3978.PNG',
    'IMG_4085.JPG',
    'IMG_4104.jpg',
    'IMG_4106.jpg',
    'IMG_4107.jpg',
    'IMG_5531.JPG',
    'IMG_5604.PNG',
    'IMG_5605.PNG',
    'IMG_5606.PNG',
    'IMG_5607.PNG',
    // Converted HEIC images (now JPG/PNG)
    'IMG_6645.jpg',
    'IMG_6646.jpg',
    'IMG_6647.jpg',
    'IMG_6648.jpg',
    'IMG_6649.jpg',
    'IMG_6650.png',
    'IMG_6651.png',
    'IMG_6655.png',
    'IMG_6657.png',
    'IMG_6659.png',
    'IMG_6660 2.png',
    'IMG_6660 3.png',
    'IMG_6660.png',
    'IMG_6661.png',
    'IMG_6662 2.png',
    'IMG_6662.jpg',
    'IMG_6662.png',
    'IMG_6743.JPG',
    'IMG_6814.JPG',
    'IMG_6973.jpg',
    'IMG_6979.JPG',
    'IMG_7070.png',
    'IMG_7071.png',
    'IMG_7072.JPG',
    'IMG_7077.png',
    'IMG_7081.png',
    'IMG_7082.png',
    'IMG_7089.jpg',
    'IMG_7148.JPG',
    'IMG_8013.png',
    'IMG_8141.PNG',
    'IMG_8391.png',
    'IMG_8393.jpg',
    'IMG_8398.jpg',
    'IMG_8538.png',
    'IMG_8550.PNG',
    'IMG_8577.jpg',
    'IMG_8632.JPG',
    'IMG_8966.jpg',
  ]

  return images.map((filename, index) => ({
    id: index + 1,
    src: `/images/${filename}`,
    alt: `Memory ${index + 1}`,
    filename: filename,
  }))
}

interface ImageGalleryProps {
  onModalOpen?: (isOpen: boolean) => void
}

export default function ImageGallery({ onModalOpen }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [images, setImages] = useState<Array<{ id: number; src: string; alt: string; filename: string }>>([])
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set())

  useEffect(() => {
    setImages(getAllImages())
  }, [])

  // Notify parent when modal opens/closes
  useEffect(() => {
    if (onModalOpen) {
      onModalOpen(selectedImage !== null)
    }
  }, [selectedImage, onModalOpen])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      
      if (e.key === 'Escape') {
        setSelectedImage(null)
      } else if (e.key === 'ArrowLeft' && selectedImage > 1) {
        setSelectedImage(selectedImage - 1)
      } else if (e.key === 'ArrowRight' && selectedImage < images.length) {
        setSelectedImage(selectedImage + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage, images.length])

  const handleImageError = (id: number) => {
    setImageErrors(prev => new Set(prev).add(id))
  }

  const selectedImageData = images.find(img => img.id === selectedImage)

  return (
    <section id="gallery" className="py-16 md:py-20 px-4 relative z-10 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Our Beautiful Memories 📸
        </h2>
        <p className="text-center text-gray-500 text-lg md:text-xl mb-4">
          6 Years of Love, Laughter, and Adventures Together
        </p>
        <p className="text-center text-gray-400 text-sm mb-12 md:mb-16">
          {images.length} precious moments captured
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative group cursor-pointer"
              onClick={() => setSelectedImage(image.id)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 hover:shadow-xl transition-all duration-300">
                <div className="aspect-square relative">
                  {imageErrors.has(image.id) ? (
                    <div className="w-full h-full bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex flex-col items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-4xl md:text-5xl mb-2">🖼️</div>
                        <div className="text-xs md:text-sm text-gray-600">Image not found</div>
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={() => handleImageError(image.id)}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      loading="lazy"
                      quality={85}
                    />
                  )}
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white w-full">
                    <div className="font-semibold text-sm md:text-base truncate">{image.filename}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-center text-gray-500 mt-12 text-base md:text-lg"
        >
          💕 Click on any photo to view it larger 💕
        </motion.p>
      </motion.div>
      
      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && selectedImageData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-2 md:p-4 overflow-auto"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full min-h-full flex flex-col items-center justify-center pt-24 md:pt-32 pb-16 md:pb-20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="fixed top-4 right-4 text-white text-3xl md:text-4xl hover:text-pink-400 transition-colors z-20 bg-black/70 hover:bg-black/90 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center backdrop-blur-sm"
                aria-label="Close"
              >
                ✕
              </button>

              {/* Navigation Arrows */}
              {selectedImage > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedImage(selectedImage - 1)
                  }}
                  className="fixed left-2 md:left-4 top-1/2 -translate-y-1/2 text-white text-3xl md:text-4xl hover:text-pink-400 transition-colors z-20 bg-black/70 hover:bg-black/90 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  ‹
                </button>
              )}
              
              {selectedImage < images.length && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedImage(selectedImage + 1)
                  }}
                  className="fixed right-2 md:right-4 top-1/2 -translate-y-1/2 text-white text-3xl md:text-4xl hover:text-pink-400 transition-colors z-20 bg-black/70 hover:bg-black/90 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center backdrop-blur-sm"
                  aria-label="Next image"
                >
                  ›
                </button>
              )}
              
              {/* Image Container */}
              <div className="w-full flex flex-col items-center justify-center">
                {imageErrors.has(selectedImage) ? (
                  <div className="w-full max-w-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-lg flex flex-col items-center justify-center p-8 md:p-12 min-h-[400px]">
                    <div className="text-8xl mb-4">🖼️</div>
                    <div className="text-gray-600 text-xl">Image not available</div>
                  </div>
                ) : (
                  <div className="relative w-full flex items-center justify-center">
                    <Image
                      src={selectedImageData.src}
                      alt={selectedImageData.alt}
                      width={1920}
                      height={1080}
                      className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                      sizes="100vw"
                      onError={() => handleImageError(selectedImage)}
                      priority
                    />
                  </div>
                )}
                
                {/* Filename and Image Counter */}
                <div className="mt-6 text-center space-y-2">
                  <p className="text-white text-sm md:text-base font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                    {selectedImageData.filename}
                  </p>
                  <p className="text-white/70 text-xs md:text-sm">
                    {selectedImage} / {images.length}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
