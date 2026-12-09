import { CreationAudioProvider, useCreationAudio } from './CreationAudioProvider'
import { gardenAudio } from './gardenAudio'
import type { ReactNode } from 'react'

/** The garden's own engine, under the shared two-bus controls. */
export function GardenAudioProvider({ children }: { children: ReactNode }) {
  return <CreationAudioProvider engine={gardenAudio}>{children}</CreationAudioProvider>
}

export { useCreationAudio as useGardenAudio }
