import {
  patchWorld,
  worldUI,
  worldState,
  setChapter,
  setExplore,
  closeDiscovery,
  JACOB_LAST,
} from './jacobStore'
import { scrollToSection } from '../scroll/ScrollProvider'
import { worldAudio } from '../audio/worldAudio'

/** Jump to a chapter of Genesis 25–36 (0 = the promise passes on). */
export function goToChapter(chapter: number): void {
  const target = Math.min(JACOB_LAST, Math.max(0, chapter))
  const wasExploring = worldUI.get().explore
  if (wasExploring) setExplore(false)
  setChapter(target)
  worldState.chapter = target
  scrollToSection(`jacob-${target}`, wasExploring)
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
