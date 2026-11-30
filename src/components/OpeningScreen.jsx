import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import nameplateSvg from '../assets/dialogue box/nameplate.svg'

export default function OpeningScreen({ onStart }) {
  const [visible, setVisible] = useState(true)

  const handleStart = () => {
    setVisible(false)
    // Fire immediately: `onExitComplete` on a motion component is not a
    // supported hook (it belongs to <AnimatePresence>), so relying on it
    // left the parent stuck on the opening stage forever.
    onStart?.()
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-screen"
          className="relative flex items-center justify-center w-screen h-screen overflow-hidden cursor-pointer select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeInOut' } }}
          onClick={handleStart}
        >
          <motion.img
            src={nameplateSvg}
            alt="Nafeesath Nawfa L H F — World of Engineering, Design, Storytelling"
            className="w-[90%] max-w-3xl h-auto pointer-events-none select-none drop-shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
