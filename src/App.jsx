import { useState } from 'react'
import OpeningScreen from './components/OpeningScreen'
import PersonaStage from './components/PersonaStage'
import video from './assets/video.mp4'

function App() {
  const [stage, setStage] = useState('opening')

  const handleOpeningStart = () => setStage('persona')

  const handleSequenceComplete = () => {
    // TODO: Reveal the 2.5D Floating Island World Map here, right after the persona intro.
    console.log('Persona intro complete')
    setStage('worldMap')
  }

  return (
    <>
      {/* The video belongs to the opening screen only. It is unmounted (and stops
          playing) the moment the dialogue stage mounts, so nothing plays behind it. */}
      {stage === 'opening' && (
        <>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            src={video}
            className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
          />
          <OpeningScreen key="opening-screen" onStart={handleOpeningStart} />
        </>
      )}

      {/* Persona stage: clean gradient backdrop, no video, above nothing but itself */}
      {stage === 'persona' && (
        <div className="relative z-10 w-screen h-screen">
          <PersonaStage key="persona-stage" onComplete={handleSequenceComplete} />
        </div>
      )}

      {stage === 'worldMap' && (
        <div className="relative z-10 w-screen h-screen overflow-hidden bg-verdant-abyss">
          {/* TODO: Reveal the 2.5D Floating Island World Map here */}
        </div>
      )}
    </>
  )
}

export default App
