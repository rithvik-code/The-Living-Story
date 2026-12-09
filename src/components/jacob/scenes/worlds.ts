import { lazy } from 'react'

/**
 * Each environment is its own chunk. Only the act on screen is mounted.
 */
export const CanaanScene = lazy(() =>
  import('../world/Canaan').then((module) => ({ default: module.CanaanWorld })),
)
export const HuntScene = lazy(() =>
  import('../world/Hunt').then((module) => ({ default: module.HuntWorld })),
)
export const HouseScene = lazy(() =>
  import('../world/House').then((module) => ({ default: module.HouseWorld })),
)
export const RoadScene = lazy(() =>
  import('../world/Road').then((module) => ({ default: module.RoadWorld })),
)
export const BethelScene = lazy(() =>
  import('../world/Bethel').then((module) => ({ default: module.BethelWorld })),
)
export const HaranScene = lazy(() =>
  import('../world/Haran').then((module) => ({ default: module.HaranWorld })),
)
export const JabbokScene = lazy(() =>
  import('../world/Jabbok').then((module) => ({ default: module.JabbokWorld })),
)
export const SeirScene = lazy(() =>
  import('../world/Seir').then((module) => ({ default: module.SeirWorld })),
)

export type { JacobWorldProps } from '../world/parts'
