import { lazy } from 'react'

/**
 * Each environment is its own chunk. Only the world on screen is mounted.
 */
export const EgyptSettlementScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.EgyptSettlementWorld })),
)
export const PalaceScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.PalaceWorld })),
)
export const LabourScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.LabourWorld })),
)
export const NileScene = lazy(() =>
  import('../world/Egypt').then((module) => ({ default: module.NileWorld })),
)
export const MidianScene = lazy(() =>
  import('../world/Desert').then((module) => ({ default: module.MidianWorld })),
)
export const RoadScene = lazy(() =>
  import('../world/Desert').then((module) => ({ default: module.RoadWorld })),
)
export const HorebScene = lazy(() =>
  import('../world/Mountain').then((module) => ({ default: module.HorebWorld })),
)
export const BushScene = lazy(() =>
  import('../world/Mountain').then((module) => ({ default: module.BushWorld })),
)

export type { ExodusWorldProps } from '../world/parts'
