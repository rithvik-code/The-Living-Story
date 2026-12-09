import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WorldAudioProvider } from '../../lib/audio/WorldAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { JacobScrollDirector } from '../../lib/jacob/JacobScrollDirector'
import { worldUI, patchWorld } from '../../lib/jacob/jacobStore'
import { goToChapter } from '../../lib/jacob/jacobControls'
import { JACOB_CHAPTERS } from '../../data/jacob'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { JacobStage } from './JacobStage'
import { JacobHUD } from './JacobHUD'
import { JacobChapterSection } from './JacobChapterSection'
import { JacobInspectCard } from './JacobInspectCard'
import { JacobExploreUI } from './JacobExploreUI'
import { JacobTutorial } from './JacobTutorial'
import { JacobReading } from './JacobReading'
import '../../styles/creation.css'
import '../../styles/jacob.css'

/**
 * Isaac, Jacob and Esau — Genesis 25–36.
 * Eight environments, thirty-two chapters, and the household through which
 * the promise becomes a people.
 */
export function JacobExperience() {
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
        <JacobScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="jacob"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
        >
          <JacobStage />
          <JacobHUD />
          <JacobInspectCard />

          <a
            href="#jacob-2"
            className="sr-only"
            onClick={(event) => {
              event.preventDefault()
              goToChapter(2)
            }}
          >
            Skip to Isaac and Rebekah
          </a>

          <main className="jacob__scroll" aria-hidden={state.explore}>
            {JACOB_CHAPTERS.map((chapter) => (
              <JacobChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <JacobExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <JacobTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <JacobReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </WorldAudioProvider>
  )
}
