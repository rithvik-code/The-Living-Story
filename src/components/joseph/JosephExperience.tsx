import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WorldAudioProvider } from '../../lib/audio/WorldAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { JosephScrollDirector } from '../../lib/joseph/JosephScrollDirector'
import { worldUI, patchWorld } from '../../lib/joseph/josephStore'
import { goToChapter } from '../../lib/joseph/josephControls'
import { JOSEPH_CHAPTERS } from '../../data/joseph'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { JosephStage } from './JosephStage'
import { JosephHUD } from './JosephHUD'
import { JosephChapterSection } from './JosephChapterSection'
import { JosephInspectCard } from './JosephInspectCard'
import { JosephExploreUI } from './JosephExploreUI'
import { JosephTutorial } from './JosephTutorial'
import { JosephReading } from './JosephReading'
import '../../styles/creation.css'
import '../../styles/joseph.css'

/**
 * Joseph — Genesis 37–50.
 * Nine environments, thirty-eight chapters, and the last great narrative of
 * Genesis: dreams, betrayal, Egypt and forgiveness.
 */
export function JosephExperience() {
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
        <JosephScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="joseph"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
        >
          <JosephStage />
          <JosephHUD />
          <JosephInspectCard />

          <a
            href="#joseph-2"
            className="sr-only"
            onClick={(event) => {
              event.preventDefault()
              goToChapter(2)
            }}
          >
            Skip to the dreams of Joseph
          </a>

          <main className="joseph__scroll" aria-hidden={state.explore}>
            {JOSEPH_CHAPTERS.map((chapter) => (
              <JosephChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <JosephExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <JosephTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <JosephReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </WorldAudioProvider>
  )
}
