import { lazy } from 'react'

/**
 * Each environment is its own chunk. Only the act on screen is mounted.
 */
export const CanaanScene = lazy(() =>
  import('../world/Places').then((module) => ({ default: module.CanaanWorld })),
)
export const DothanScene = lazy(() =>
  import('../world/Places').then((module) => ({ default: module.DothanWorld })),
)
export const TamarScene = lazy(() =>
  import('../world/Places').then((module) => ({ default: module.TamarWorld })),
)
export const PotipharScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.PotipharWorld })),
)
export const PrisonScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.PrisonWorld })),
)
export const PalaceScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.PalaceWorld })),
)
export const GranaryScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.GranaryWorld })),
)
export const GoshenScene = lazy(() =>
  import('../world/Goshen').then((module) => ({ default: module.GoshenWorld })),
)
export const GenesisScene = lazy(() =>
  import('../world/Goshen').then((module) => ({ default: module.GenesisWorld })),
)

export type { JosephWorldProps } from '../world/parts'
