import { createStore } from '../store'

export interface Inspect {
  id: string
  title: string
  reference: string
  body: string
}

/** A quiet card shown when the visitor touches an object in the world. */
export const inspectStore = createStore<Inspect | null>(null)

export function inspect(item: Inspect): void {
  inspectStore.set(item)
}

export function closeInspect(): void {
  inspectStore.set(null)
}
