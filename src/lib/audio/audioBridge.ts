import { createStore } from '../store'
import type { AudioCue } from './AudioEngine'

/**
 * The WebGL scene renders in its own renderer root, so React context from the
 * DOM tree is not available inside the Canvas. The scene reaches audio through
 * this tiny bridge instead — no context bridging library needed.
 */
export interface AudioBridge {
  play: (cue: AudioCue) => void
}

export const audioBridge = createStore<AudioBridge>({ play: () => undefined })
