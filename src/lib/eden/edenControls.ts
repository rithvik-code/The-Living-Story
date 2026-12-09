import { patchEden, edenUI, edenWorld, setChapter, setExplore, closeDiscovery } from './edenStore'
import { scrollToSection } from '../scroll/ScrollProvider'
import { gardenAudio } from '../audio/gardenAudio'

/** Jump to a movement of the garden story (0 = the garden gate). */
export function goToChapter(chapter: number): void {
  const target = Math.min(8, Math.max(0, chapter))
  setChapter(target)
  edenWorld.chapter = target
  scrollToSection(`eden-${target}`)
}

export function enterGarden(): void {
  gardenAudio.cue('transition')
  goToChapter(1)
}

export function enterExploration(): void {
  gardenAudio.cue('reveal')
  closeDiscovery()
  setExplore(true)
}

export function leaveExploration(): void {
  setExplore(false)
  goToChapter(Math.max(1, edenUI.get().chapter))
}

export function replayChapter(chapter: number): void {
  patchEden({ paused: false, replay: edenUI.get().replay + 1 })
  gardenAudio.cue('transition')
  goToChapter(chapter)
}
