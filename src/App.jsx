import { useState } from 'react'
import PersonaStage from './components/PersonaStage'
import WorldMap from './components/WorldMap'
import CloudTransition from './components/CloudTransition'

function App() {
  const [stage, setStage] = useState('persona')
  const [pendingStage, setPendingStage] = useState(null)

  const isTransitioning = pendingStage !== null

  // Every top-level screen change is covered by the diagonal split curtain.
  const navigateTo = (nextStage) => {
    if (nextStage === stage || pendingStage !== null) return
    setPendingStage(nextStage)
  }

  const handleMidSwap = () => {
    setStage((current) => pendingStage ?? current)
  }

  const handleTransitionComplete = () => {
    setPendingStage(null)
  }

  return (
    <>
      {/* Launch directly into the NPC conversation — no opening title or video. */}
      {stage === 'persona' && (
        <div className="relative z-10 w-screen h-screen">
          <PersonaStage key="persona-stage" onComplete={() => navigateTo('worldMap')} />
        </div>
      )}

      {stage === 'worldMap' && (
        <WorldMap key="world-map" onReplayIntro={() => navigateTo('persona')} />
      )}

      {isTransitioning && (
        <CloudTransition
          isActive
          onMidSwap={handleMidSwap}
          onComplete={handleTransitionComplete}
        />
      )}
    </>
  )
}

export default App
