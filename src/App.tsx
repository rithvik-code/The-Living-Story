import { useEffect, useState } from 'react'
import { AudioProvider } from './lib/audio/AudioProvider'
import { ScrollProvider } from './lib/scroll/ScrollProvider'
import { Preloader } from './components/Preloader'
import { Atmosphere } from './components/Atmosphere'
import { CinematicCursor } from './components/CinematicCursor'
import { Navigation } from './components/Navigation'
import { ProgressRail } from './components/ProgressRail'
import { DiscoveryPanel } from './components/DiscoveryPanel'
import { World } from './components/scene/World'
import { Hero } from './sections/Hero'
import { Foundations } from './sections/Foundations'
import { Chamber } from './sections/Chamber'
import { Footer } from './sections/Footer'
import { CreationExperience } from './components/creation/CreationExperience'
import { EdenExperience } from './components/eden/EdenExperience'
import { AfterEdenExperience } from './components/afterEden/AfterEdenExperience'
import { AbrahamExperience } from './components/abraham/AbrahamExperience'
import { JacobExperience } from './components/jacob/JacobExperience'
import { JosephExperience } from './components/joseph/JosephExperience'
import { ExodusExperience } from './components/exodus/ExodusExperience'
import { GenesisIndexExperience } from './components/genesis/GenesisIndexExperience'

/**
 * Three experiences share one foundation:
 *  - the threshold (Part One)
 *  - the Creation (Part Two), reached at #genesis
 *  - the Garden of Eden (Part Three), reached at #eden
 *  - the world after Eden (Part Four), reached at #after-eden
 *  - Abraham and the Promise (Part Five), reached at #abraham
 *  - Isaac, Jacob and Esau (Part Six), reached at #jacob
 *  - Joseph (Part Four, Subpart 04E), reached at #joseph
 */
function useRoute(): string {
  const [route, setRoute] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash.replace('#', ''),
  )

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace('#', ''))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}

function ThresholdView() {
  return (
    <AudioProvider>
      <Preloader />
      <div className="stage" aria-hidden="true">
        <World />
      </div>
      <Atmosphere />
      <CinematicCursor />

      <ScrollProvider>
        <a href="#foundations" className="sr-only">
          Skip to the first chapter
        </a>

        <Navigation />
        <ProgressRail />

        <main className="scroll">
          <Hero />
          <Foundations />
          <Chamber />
          <Footer />
        </main>
      </ScrollProvider>

      <DiscoveryPanel />
    </AudioProvider>
  )
}

export default function App() {
  const route = useRoute()

  if (route === 'genesis') {
    return <CreationExperience />
  }

  if (route === 'eden') {
    return <EdenExperience />
  }

  if (route === 'after-eden') {
    return <AfterEdenExperience />
  }

  if (route === 'abraham') {
    return <AbrahamExperience />
  }

  if (route === 'jacob') {
    return <JacobExperience />
  }

  if (route === 'joseph') {
    return <JosephExperience />
  }

  if (route === 'exodus' || route === 'moses') {
    return <ExodusExperience />
  }

  if (route === 'genesis-complete' || route.startsWith('genesis-complete/')) {
    return <GenesisIndexExperience />
  }

  return <ThresholdView />
}
