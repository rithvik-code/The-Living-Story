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

export default function App() {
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
