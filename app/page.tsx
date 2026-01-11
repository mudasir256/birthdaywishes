'use client'

import { useState, useEffect } from 'react'
import ImageGallery from '@/components/ImageGallery'
import SweetMessages from '@/components/SweetMessages'
import Hero from '@/components/Hero'
import Timeline from '@/components/Timeline'
import TimelineWithImages from '@/components/TimelineWithImages'
import FloatingHearts from '@/components/FloatingHearts'
import Celebration from '@/components/Celebration'
import AudioPlayer from '@/components/AudioPlayer'
import Header from '@/components/Header'
import LoveLetter from '@/components/LoveLetter'
import ReasonsILoveYou from '@/components/ReasonsILoveYou'
import RomanticQuotes from '@/components/RomanticQuotes'
import MemoriesTimeline from '@/components/MemoriesTimeline'
import MemoriesWithImages from '@/components/MemoriesWithImages'
import FeaturedMemories from '@/components/FeaturedMemories'
import BirthdayWishes from '@/components/BirthdayWishes'
import FutureDreams from '@/components/FutureDreams'
import FinalMessage from '@/components/FinalMessage'
import Footer from '@/components/Footer'

export default function Home() {
  const [showContent, setShowContent] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <AudioPlayer />
      <Header isModalOpen={isModalOpen} />
      <Celebration />
      <FloatingHearts />
      <Hero />
      {showContent && (
        <>
          <LoveLetter />
          <ReasonsILoveYou />
          <SweetMessages />
          <RomanticQuotes />
          <FeaturedMemories />
          <TimelineWithImages />
          <MemoriesWithImages />
          <ImageGallery onModalOpen={setIsModalOpen} />
          <BirthdayWishes />
          <FutureDreams />
          
          <FinalMessage />
        </>
      )}
      <Footer />
    </main>
  )
}

