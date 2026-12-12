import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WorldAudioProvider } from '../../lib/audio/WorldAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { ExodusScrollDirector } from '../../lib/exodus/ExodusScrollDirector'
import { worldUI, patchWorld } from '../../lib/exodus/exodusStore'
import { goToChapter } from '../../lib/exodus/exodusControls'
import { EXODUS_CHAPTERS } from '../../data/exodus'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { ExodusStage } from './ExodusStage'
import { ExodusHUD } from './ExodusHUD'
import { ExodusChapterSection } from './ExodusChapterSection'
import { ExodusInspectCard } from './ExodusInspectCard'
import { ExodusExploreUI } from './ExodusExploreUI'
import { ExodusTutorial } from './ExodusTutorial'
import { ExodusReading } from './ExodusReading'
import '../../styles/creation.css'
import '../../styles/exodus.css'

/**
 * Exodus — 1–6. Moses, from Egypt to the burning bush.
 * Eight environments, thirty-five chapters, and the call of a reluctant man.
 */
export function ExodusExperience() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)

  useEffect(() => {
    window.scrollTo(0, 0)
    patchWorld({
      chapter: 0,
      started: false,
      explore: false,
      tutorial: false,
      chrome: true,
      reading: false,
      panel: 'none',
      paused: false,
      soundOpen: false,
    })
    document.body.classList.remove('is-reading', 'is-exploring')
    document.body.style.overflow = ''
    return () => {
      document.body.classList.remove('is-exploring')
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <WorldAudioProvider>
      <ScrollProvider>
        <ExodusScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="exodus"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
          data-panel={state.panel}
        >
          <ExodusStage />
          <ExodusHUD />
          <ExodusInspectCard />

          <a
            href="#exodus-2"
            className="sr-only"
            onClick={(event) => {
              event.preventDefault()
              goToChapter(2)
            }}
          >
            Skip to the new king
          </a>

          <main className="exodus__scroll" aria-hidden={state.explore}>
            {EXODUS_CHAPTERS.map((chapter) => (
              <ExodusChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <ExodusExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <ExodusTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <ExodusReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </WorldAudioProvider>
  )
}
