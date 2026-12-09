import {
  patchWorld,
  worldUI,
  worldState,
  setChapter,
  setExplore,
  closeDiscovery,
  ABRAHAM_LAST,
} from './abrahamStore'
import { scrollToSection } from '../scroll/ScrollProvider'
import { worldAudio } from '../audio/worldAudio'

/** Jump to a chapter of Genesis 12–25 (0 = after the dispersion). */
export function goToChapter(chapter: number): void {
  const target = Math.min(ABRAHAM_LAST, Math.max(0, chapter))
  setChapter(target)
  worldState.chapter = target
  scrollToSection(`abraham-${target}`)
}

export function continueStory(): void {
  worldAudio.cue('transition')
  goToChapter(1)
}

export function enterExploration(): void {
  worldAudio.cue('reveal')
  closeDiscovery()
  setExplore(true)
}

export function leaveExploration(): void {
  setExplore(false)
  goToChapter(Math.max(1, worldUI.get().chapter))
}

export function replayChapter(chapter: number): void {
  patchWorld({ paused: false, replay: worldUI.get().replay + 1 })
  worldAudio.cue('transition')
  goToChapter(chapter)
}
