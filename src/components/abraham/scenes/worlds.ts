import { lazy } from 'react'

/**
 * Each environment is its own chunk. Only the act on screen is mounted.
 */
export const MesopotamiaScene = lazy(() =>
  import('../world/Mesopotamia').then((module) => ({ default: module.MesopotamiaWorld })),
)
export const CanaanScene = lazy(() =>
  import('../world/Canaan').then((module) => ({ default: module.CanaanWorld })),
)
export const EgyptScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.EgyptWorld })),
)
export const WildernessScene = lazy(() =>
  import('../world/Desert').then((module) => ({ default: module.WildernessWorld })),
)
export const MamreScene = lazy(() =>
  import('../world/Desert').then((module) => ({ default: module.MamreWorld })),
)
export const SalemScene = lazy(() =>
  import('../world/Desert').then((module) => ({ default: module.SalemWorld })),
)
export const StarsScene = lazy(() =>
  import('../world/Heights').then((module) => ({ default: module.StarsWorld })),
)
export const MoriahScene = lazy(() =>
  import('../world/Heights').then((module) => ({ default: module.MoriahWorld })),
)

export type { WorldProps } from '../world/parts'
