import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import openingVideo from '../assets/video.mp4'
import nameplateSvg from '../assets/dialogue box/nameplate.svg'

export default function OpeningScreen({ onStart }) {
  const [visible, setVisible] = useState(true)

  // Fade the whole screen out first; App switches to the dialogue stage only
  // once the exit animation has actually finished.
  const handleStart = () => {
    if (visible) setVisible(false)
  }

  return (
    <AnimatePresence onExitComplete={onStart}>
      {visible && (
        <motion.div
          key="opening-screen"
          className="relative flex items-center justify-center w-screen h-screen overflow-hidden cursor-pointer select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          onClick={handleStart}
        >
          <video
            src={openingVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* All typography lives inside the SVG; no HTML text overlays. */}
          <motion.img
            src={nameplateSvg}
            alt="Nafeesath Nawfa L H F — World of Engineering, Design and Storytelling"
            draggable={false}
            className="relative z-10 w-[90%] max-w-3xl h-auto pointer-events-none select-none drop-shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
