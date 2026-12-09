import { CreationAudioProvider, useCreationAudio } from './CreationAudioProvider'
import { worldAudio } from './worldAudio'
import type { ReactNode } from 'react'

/** The world-after-Eden engine, under the shared two-bus controls. */
export function WorldAudioProvider({ children }: { children: ReactNode }) {
  return <CreationAudioProvider engine={worldAudio}>{children}</CreationAudioProvider>
}

export { useCreationAudio as useWorldAudio }
