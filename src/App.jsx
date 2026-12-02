import { useState } from 'react'
import OpeningScreen from './components/OpeningScreen'
import PersonaStage from './components/PersonaStage'
import AboutMeCodex from './components/AboutMeCodex'

export default function App() {
  const [stage, setStage] = useState('opening')

  if (stage === 'opening') {
    return <OpeningScreen onStart={() => setStage('dialogue')} />
  }

  if (stage === 'dialogue') {
    return <PersonaStage onComplete={() => setStage('codex')} />
  }

  return <AboutMeCodex onReplayIntro={() => setStage('dialogue')} />
}
