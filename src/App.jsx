import { useState } from 'react'
import OpeningScreen from './components/OpeningScreen'
import PersonaStage from './components/PersonaStage'

export default function App() {
  const [stage, setStage] = useState('opening')

  if (stage === 'opening') {
    return <OpeningScreen onStart={() => setStage('dialogue')} />
  }

  if (stage === 'dialogue') {
    return <PersonaStage onComplete={() => setStage('world')} />
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0B1A30]">
      {/* TODO: Reveal floating islands world map here */}
    </main>
  )
}
