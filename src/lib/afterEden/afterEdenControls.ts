import { patchWorld, worldUI, worldState, setChapter, setExplore, closeDiscovery } from './afterEdenStore'
import { scrollToSection } from '../scroll/ScrollProvider'
import { worldAudio } from '../audio/worldAudio'

/** Jump to a movement of Genesis 4–11 (0 = the world after Eden). */
export function goToChapter(chapter: number): void {
  const target = Math.min(20, Math.max(0, chapter))
  setChapter(target)
  worldState.chapter = target
  scrollToSection(`world-${target}`)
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
