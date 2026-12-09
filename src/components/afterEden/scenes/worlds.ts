import { lazy } from 'react'

/**
 * Each environment is its own chunk. Only the act on screen is mounted, so
 * the flood and the city never sit in memory beside the fields.
 */
export const CainScene = lazy(() =>
  import('../world/CainWorld').then((module) => ({ default: module.CainWorld })),
)
export const LineageScene = lazy(() =>
  import('../world/LineageWorld').then((module) => ({ default: module.LineageWorld })),
)
export const NoahScene = lazy(() =>
  import('../world/NoahWorld').then((module) => ({ default: module.NoahWorld })),
)
export const BabelScene = lazy(() =>
  import('../world/BabelWorld').then((module) => ({ default: module.BabelWorld })),
)
export const InteriorScene = lazy(() =>
  import('../world/ArkInterior').then((module) => ({ default: module.ArkInterior })),
)

export interface SceneProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: 'cain' | 'abel' | 'noah' | 'enoch') => void
  onHover?: (id: string | null) => void
}
