import { patchUI, uiStore, setDay } from '../../lib/creation/uiStore'
import { scrollToSection } from '../../lib/scroll/ScrollProvider'
import { creationAudio } from '../../lib/audio/creationAudio'
import { closeInspect } from '../../lib/creation/inspectStore'
import { resetCursor } from '../../lib/interaction/cursorStore'

/** Jump to a day (0 = the opening). */
export function scrollToDay(day: number): void {
  const target = Math.min(7, Math.max(0, day))
  setDay(target)
  scrollToSection(`day-${target}`)
}

export function openPanel(panel: 'scripture' | 'context'): void {
  creationAudio.cue('select')
  patchUI({ panel })
}

export function replayScene(day: number): void {
  patchUI({ paused: false, replay: uiStore.get().replay + 1 })
  creationAudio.cue('transition')
  scrollToSection(`day-${Math.min(7, Math.max(0, day))}`)
}

export function dismissInspect(): void {
  closeInspect()
  resetCursor('scene')
}
