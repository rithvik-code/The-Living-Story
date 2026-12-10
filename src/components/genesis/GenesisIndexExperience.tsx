import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { GenesisHero } from './GenesisHero'
import { GenesisMovements } from './GenesisMovements'
import { GenesisCoverage } from './GenesisCoverage'
import { GenesisExplorer } from './GenesisExplorer'
import { GenesisCompletion } from './GenesisCompletion'
import { GenesisReading } from './GenesisReading'
import { GenesisTransition } from './GenesisTransition'
import { genesisIndex, openReading } from '../../lib/genesis/genesisStore'
import '../../styles/creation.css'
import '../../styles/genesis.css'

/**
 * The whole of Genesis, gathered in one place.
 *
 * This page does not retell the stories. It is the index, the map and the
 * reading room for the six experiences that already exist, and it names the
 * passages that were not built as scenes.
 */
export function GenesisIndexExperience() {
  const state = useSyncExternalStore(genesisIndex.subscribe, genesisIndex.get, genesisIndex.get)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.classList.remove('is-reading', 'is-exploring')
    document.body.style.overflow = ''
    genesisIndex.set({ movement: null, reading: null, catholic: false })

    const openFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      const match = hash.match(/^genesis-complete\/(\d+)$/)
      if (match) {
        const chapter = Math.min(50, Math.max(1, Number(match[1])))
        openReading(chapter)
      }
    }

    openFromHash()
    window.addEventListener('hashchange', openFromHash)

    return () => {
      window.removeEventListener('hashchange', openFromHash)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="gx" data-reading={state.reading !== null}>
      <div className="gx-sky" aria-hidden="true">
        <div className="gx-sky__stars" />
        <div className="gx-sky__dawn" />
        <div className="gx-sky__grain" />
      </div>

      <header className="gx-top">
        <a className="gx-top__mark" href="#threshold" aria-label="The Living Story — return to the threshold">
          The Living Story
        </a>
        <nav className="gx-top__nav" aria-label="Genesis">
          <a href="#genesis">Creation</a>
          <a href="#eden">Eden</a>
          <a href="#after-eden">After Eden</a>
          <a href="#abraham">Abraham</a>
          <a href="#jacob">Jacob</a>
          <a href="#joseph">Joseph</a>
        </nav>
        <button type="button" className="gx-top__read" onClick={() => openReading(state.chapter)}>
          Read Genesis
        </button>
      </header>

      <main className="gx-main">
        <GenesisHero />
        <GenesisMovements />
        <GenesisCoverage />
        <GenesisExplorer />
        <GenesisCompletion />
      </main>

      <footer className="gx-foot">
        <p>
          Scripture: Douay–Rheims (Challoner), public domain, taken from drbo.org. Commentary,
          coverage notes, maps, timelines and visual notes belong to this project. Catechism
          references are summaries in our own words, not quotations.
        </p>
        <p className="gx-foot__note">
          God is never depicted. The maps are schematic and are not to scale. Where a place, date or
          genealogy is uncertain, the page says so.
        </p>
      </footer>

      <AnimatePresence>
        {state.movement ? <GenesisTransition key="transition" id={state.movement} /> : null}
      </AnimatePresence>

      <AnimatePresence>
        {state.reading !== null ? <GenesisReading key={`reading-${state.reading}`} chapter={state.reading} /> : null}
      </AnimatePresence>
    </div>
  )
}
