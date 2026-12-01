import { useState } from 'react'
import OpeningScreen from './components/OpeningScreen'
import PersonaStage from './components/PersonaStage'
import WorldMap from './components/WorldMap'
import video from './assets/video.mp4'

function App() {
  const [stage, setStage] = useState('opening')

  const handleOpeningStart = () => setStage('persona')

  const handleSequenceComplete = () => setStage('worldMap')

  const handleReplayIntro = () => setStage('persona')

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

      {/* Persona stage: full-scene artwork backdrop, no video, above nothing but itself */}
      {stage === 'persona' && (
        <div className="relative z-10 w-screen h-screen">
          <PersonaStage key="persona-stage" onComplete={handleSequenceComplete} />
        </div>
      )}

      {stage === 'worldMap' && (
        <WorldMap key="world-map" onReplayIntro={handleReplayIntro} />
      )}
    </>
  )
}

export default App
