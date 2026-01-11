'use client'

import { useEffect, useRef, useState } from 'react'

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [userInteracted, setUserInteracted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Set volume
    audio.volume = 0.6
    
    // Try to play automatically
    const attemptPlay = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error) {
        // Autoplay was prevented - wait for user interaction
        console.log('Autoplay prevented, waiting for user interaction')
      }
    }

    attemptPlay()

    // Play on any user interaction (click, touch, scroll, etc.)
    const handleUserInteraction = async () => {
      if (!userInteracted && audio.paused) {
        try {
          await audio.play()
          setIsPlaying(true)
          setUserInteracted(true)
        } catch (error) {
          console.log('Could not play audio:', error)
        }
      }
    }

    // Listen for various user interactions
    const events = ['click', 'touchstart', 'scroll', 'keydown']
    events.forEach(event => {
      document.addEventListener(event, handleUserInteraction, { once: true })
    })

    // Ensure audio loops
    audio.loop = true

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleUserInteraction)
      })
    }
  }, [userInteracted])

  return (
    <>
      <audio
        ref={audioRef}
        src="/happy-birthday-357371.mp3"
        loop
        preload="auto"
        className="hidden"
      />
      {!isPlaying && (
        <div className="fixed bottom-4 right-4 z-50 bg-pink-500 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-pulse">
          🎵 Click anywhere to play music
        </div>
      )}
    </>
  )
}

