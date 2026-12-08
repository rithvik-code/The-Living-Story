import { createStore } from '../store'

export interface Discovery {
  eyebrow: string
  verse: string
  cite: string
  body: string
}

export const discoveryStore = createStore<Discovery | null>(null)

export function openDiscovery(discovery: Discovery): void {
  discoveryStore.set(discovery)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}
